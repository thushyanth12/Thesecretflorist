import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const REPO_ROOT = path.resolve(import.meta.dirname, '..');
const SCRIPT_SRC = fs.readFileSync(path.join(REPO_ROOT, 'script.js'), 'utf8');

function loadSearchAndCatalog() {
    const productsEnd = SCRIPT_SRC.indexOf('];', SCRIPT_SRC.indexOf('const products = [')) + 2;
    const productsSlice = SCRIPT_SRC.slice(0, productsEnd);

    const synStart = SCRIPT_SRC.indexOf('const SEARCH_SYNONYMS = {');
    const synEnd = SCRIPT_SRC.indexOf('function setupMobileSearchPanel()');
    const searchSlice = SCRIPT_SRC.slice(synStart, synEnd);

    const normCatStart = SCRIPT_SRC.indexOf('function normalizeCategory(product)');
    const normCatEnd = SCRIPT_SRC.indexOf('function renderProducts()');
    const normCatSlice = SCRIPT_SRC.slice(normCatStart, normCatEnd);

    const ctx = vm.createContext({});
    vm.runInContext(
        `${productsSlice}\n${searchSlice}\n${normCatSlice}\nthis.products = products;\nthis.parseSearchQuery = parseSearchQuery;\nthis.normalizeSearchText = normalizeSearchText;\nthis.normalizeCategory = normalizeCategory;`,
        ctx
    );
    return ctx;
}

function filterCatalog(ctx, rawQuery, { category = 'all', occasion = 'all', maxPrice = 100000 } = {}) {
    const parsed = ctx.parseSearchQuery(rawQuery);
    const searchTerm = parsed.keywords;
    const searchSynonymTerm = parsed.synonymKeywords;
    const searchPriceLimit = parsed.priceLimit;
    const searchPriceInclusive = parsed.inclusive;

    return ctx.products.filter(product => {
        const productCategories = ctx.normalizeCategory(product);
        const matchesCategory = category === 'all' || productCategories.includes(category);
        const matchesOccasion = occasion === 'all' || productCategories.includes(occasion);

        const normalizedName = ctx.normalizeSearchText(product.name);
        const normalizedDesc = ctx.normalizeSearchText(product.description);
        const matchesSearch = !searchTerm ||
            normalizedName.includes(searchTerm) ||
            normalizedDesc.includes(searchTerm) ||
            productCategories.some(cat => cat.includes(searchTerm) || cat.replace(/-/g, ' ').includes(searchTerm)) ||
            (searchSynonymTerm && (
                normalizedName.includes(searchSynonymTerm) ||
                normalizedDesc.includes(searchSynonymTerm) ||
                productCategories.some(cat => cat.includes(searchSynonymTerm))
            ));

        const price = product.price;
        const priceKnown = typeof price === 'number' && Number.isFinite(price);
        const matchesMaxPrice = !priceKnown || price <= maxPrice;
        let matchesSearchPrice = true;
        if (searchPriceLimit !== null) {
            matchesSearchPrice = priceKnown && (searchPriceInclusive
                ? price <= searchPriceLimit
                : price < searchPriceLimit);
        }

        return matchesCategory && matchesOccasion && matchesSearch && matchesMaxPrice && matchesSearchPrice;
    });
}

function existsExactCase(relPath) {
    const parts = relPath.split('/').filter(Boolean);
    let cur = REPO_ROOT;
    for (const part of parts) {
        if (!fs.existsSync(cur)) return false;
        const entries = fs.readdirSync(cur);
        if (!entries.includes(part)) return false;
        cur = path.join(cur, part);
    }
    return fs.existsSync(cur);
}

test('catalog integrity: unique IDs, normalized names, exact-case images, no duplicate images', () => {
    const ctx = loadSearchAndCatalog();
    assert.ok(ctx.products.length > 0, 'Catalog should not be empty');

    const ids = new Set();
    const names = new Set();
    const images = new Set();

    for (const p of ctx.products) {
        assert.ok(!ids.has(p.id), `Duplicate product ID: ${p.id}`);
        ids.add(p.id);

        const norm = ctx.normalizeSearchText(p.name);
        assert.ok(!names.has(norm), `Duplicate normalized name: ${p.name}`);
        names.add(norm);

        assert.ok(existsExactCase(p.image), `Missing or case-mismatched image for #${p.id}: ${p.image}`);
        assert.ok(!images.has(p.image), `Duplicate image reference: ${p.image}`);
        images.add(p.image);
    }
});

test('every product in the catalog is returned when searching its full displayed name under All', () => {
    const ctx = loadSearchAndCatalog();
    const failures = [];
    for (const p of ctx.products) {
        const results = filterCatalog(ctx, p.name);
        if (!results.some(r => r.id === p.id)) {
            failures.push({ id: p.id, name: p.name });
        }
    }
    assert.deepEqual(failures, [], `Products missing from full-name search: ${JSON.stringify(failures)}`);
});

test('required search acceptance queries return expected IDs or categories', () => {
    const ctx = loadSearchAndCatalog();

    assert.ok(filterCatalog(ctx, '014 - Crisp Rupees Money Bouquet').some(p => p.id === 14));
    assert.ok(filterCatalog(ctx, '016 - Memories in Bloom').some(p => p.id === 16));

    const chocResults = filterCatalog(ctx, 'chocolate bouquet');
    assert.ok(chocResults.length > 0);
    assert.ok(chocResults.some(p => ctx.normalizeCategory(p).includes('chocolate-bouquet')));

    const teddyResults = filterCatalog(ctx, 'teddies');
    const expectedTeddies = ctx.products.filter(p => ctx.normalizeCategory(p).includes('teddy-bouquet'));
    assert.equal(teddyResults.length, expectedTeddies.length);
    assert.ok(teddyResults.every(p => ctx.normalizeCategory(p).includes('teddy-bouquet')));

    const fragResults = filterCatalog(ctx, 'fragrance');
    const expectedPerfume = ctx.products.filter(p => ctx.normalizeCategory(p).includes('perfume-bouquet'));
    assert.equal(fragResults.length, expectedPerfume.length);
    assert.ok(fragResults.every(p => ctx.normalizeCategory(p).includes('perfume-bouquet')));

    assert.ok(filterCatalog(ctx, 'FIRST   STEP').some(p => p.id === 1));
    assert.ok(filterCatalog(ctx, "Healer's Honor").some(p => p.id === 4));
    assert.ok(filterCatalog(ctx, 'Healer\u2019s Honor').some(p => p.id === 4));

    assert.equal(filterCatalog(ctx, 'unavailable-nonexistent-bouquet-xyz').length, 0);
});

test('budget search boundaries exclude unpriced items and respect inclusive/exclusive operators', () => {
    const ctx = loadSearchAndCatalog();
    const priced = ctx.products.filter(p => typeof p.price === 'number');
    const minPrice = Math.min(...priced.map(p => p.price));

    assert.equal(filterCatalog(ctx, `under ${minPrice}`).length, 0);

    const uptoMin = filterCatalog(ctx, `up to ${minPrice}`);
    const expectedAtMin = priced.filter(p => p.price <= minPrice);
    assert.equal(uptoMin.length, expectedAtMin.length);
    assert.ok(uptoMin.every(p => typeof p.price === 'number' && p.price <= minPrice));

    const rupee1000 = filterCatalog(ctx, '₹1,000');
    assert.equal(rupee1000.length, 0);
    assert.ok(!rupee1000.some(p => p.id === 21));

    // Unpriced & prebook remain discoverable in ordinary browsing
    const ordinary = filterCatalog(ctx, 'Blush Tulip Whisper');
    assert.ok(ordinary.some(p => p.id === 21));

    // Bare number remains searchable as catalog text
    const bareNum = filterCatalog(ctx, '014');
    assert.ok(bareNum.some(p => p.id === 14));

    // Placeholder query returns relevant chocolate bouquets
    const placeholderResults = filterCatalog(ctx, 'chocolate under 2000');
    assert.ok(placeholderResults.length > 0);
    assert.ok(placeholderResults.every(p => typeof p.price === 'number' && p.price < 2000));
});

test('HTML files do not contain the empty-result placeholder "chocolate under 1000"', () => {
    const htmlFiles = fs.readdirSync(REPO_ROOT).filter(f => f.endsWith('.html'));
    for (const file of htmlFiles) {
        const content = fs.readFileSync(path.join(REPO_ROOT, file), 'utf8');
        assert.ok(!content.includes('chocolate under 1000'), `${file} still contains "chocolate under 1000"`);
    }
});

function loadProductRenderer() {
    const ctx = loadSearchAndCatalog();
    Object.assign(ctx, {
        currentCategory: 'all', occasionFilter: 'all', searchTerm: '', searchSynonymTerm: '',
        maxPrice: Infinity, searchPriceLimit: null, revealObserver: null,
        getProductSEOAlt: product => product.name, setupScrollAnimations() {},
        productGrid: { querySelectorAll() { return []; } }
    });
    const start = SCRIPT_SRC.indexOf('function renderProducts()');
    const end = SCRIPT_SRC.indexOf('function addToCart(', start);
    vm.runInContext(SCRIPT_SRC.slice(start, end), ctx);
    return ctx;
}

test('All shows every bouquet in order without pagination, including after filtering', () => {
    const ctx = loadProductRenderer();
    const renderedCards = () => ctx.productGrid.innerHTML.split('<div class="product-card ').slice(1);
    ctx.renderProducts();
    const cards = renderedCards();
    assert.equal(cards.length, ctx.products.length);
    ctx.products.forEach((product, i) => {
        const card = cards[i];
        assert.match(card, /loading="lazy"/);
        assert.ok(card.includes(`data-id="${product.id}"`));
        const thumbnail = card.match(/<img src="([^"]+)"/)[1];
        assert.ok(fs.existsSync(path.join(REPO_ROOT, thumbnail)), thumbnail);
        assert.ok(card.includes(`data-original="${product.image}"`));
    });

    ctx.searchTerm = ctx.normalizeSearchText(ctx.products.at(-1).name);
    ctx.renderProducts();
    assert.equal(renderedCards().length, 1);
    ctx.searchTerm = 'no-such-bouquet';
    ctx.renderProducts();
    assert.match(ctx.productGrid.innerHTML, /No bouquets/);
    ctx.searchTerm = '';
    ctx.currentCategory = 'birthday';
    ctx.renderProducts();
    assert.ok(renderedCards().length < cards.length);
    ctx.currentCategory = 'all';
    ctx.renderProducts();
    assert.deepEqual(renderedCards(), cards);
});

test('prebooking takes priority even for products in the customized category', () => {
    const ctx = loadProductRenderer();
    for (const product of ctx.products) {
        const card = ctx.productCardHTML(product);
        assert.equal(card.includes('prebook-btn'), !!product.prebook, product.name);
        if (product.prebook) {
            assert.match(card, /1 week’s notice/);
            assert.doesNotMatch(card, /customize-wa-btn/);
        }
    }
});
