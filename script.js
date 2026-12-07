const products = [
    {
        id: 1,
        name: "001 - The First Step",
        basePrice: 1800,
        get price() { return this.basePrice; },
        image: "assets/child.webp",
        description: "A gentle pastel floral bouquet crafted specially for a baby's first birthday celebration.",
        category: ["birthday","polaroids-bouquet"],
        options: [
            { name: "Add Greeting Card", price: 50, type: "checkbox" },
            { name: "Add Gift Ribbon", price: 80, type: "checkbox" },
            { name: "Add Balloon (1 pc)", price: 120, type: "checkbox" }
        ]
    },
    {
        id: 2,
        name: "002 - Blush Harmony Box",
        basePrice: 3000,
        get price() { return this.basePrice; },
        image: "assets/one.webp",
        description: "Soft pastel blooms and sweet treats arranged for elegant celebrations.",
        category: "customized"
    },
    {
        id: 3,
        name: "003 - Midnight Bloom Luxe",
        price: 1500,
        image: "assets/three.webp",
        description: "Bold florals with premium accents, designed for a modern and sophisticated gift.",
        category: ["polaroids-bouquet","wedding"]
    },
    {
        id: 4,
        name: "004 - Healer's Honor Bouquet",
        price: 2300,
        image: "assets/four.webp",
        description: "A thoughtful floral arrangement crafted especially to appreciate and celebrate doctors.",
        category: "birthday"
    },
    {
        id: 5,
        name: "005 - Ivory Spring Vase",
        price: 1800,
        image: "assets/6.webp",
        description: "A refreshing mix of white blooms and buds arranged for natural elegance.",
        category: "customized"
    },
    {
        id: 6,
        name: "006 - Scarlet Signature Wrap",
        price: 3500,
        image: "assets/7.webp",
        description: "Hand-wrapped red roses crafted to mark unforgettable moments of love.",
        category: "wedding"
    },
    {
        id: 7,
        name: "007 - Heart of Three Hundred Roses",
        price: 80000,
        image: "assets/8.webp",
        description: "A grand heart-shaped arrangement of 300 red roses, crafted to express deep devotion.",
        category: "luxury"
    },
    {
        id: 8,
        name: "008 - Hot Wheels Fire",
        basePrice: 2800,
        get price() { return this.basePrice; },
        image: "assets/nine.webp",
        description: "A bold Hot Wheels surprise wrapped with vibrant blooms and treats.",
        category: "hot-wheels",
        options: [
            { name: "Extra Hot Wheels Car", price: 200, type: "checkbox" },
            { name: "Add Greeting Card", price: 50, type: "checkbox" },
            { name: "Premium Gift Box", price: 150, type: "checkbox" }
        ]
    },
    {
        id: 9,
        name: "009 - Serene Blue Bliss",
        price: 700,
        image: "assets/eleven.webp",
        description: "Elegant blue florals paired with balloons for a calm, graceful surprise.",
        category: ["customized","budget-friendly"]
    },
    {
        id: 10,
        name: "010 - Blush Celebration Box",
        price: 700,
        image: "assets/twelve.webp",
        description: "Soft pink florals and balloons crafted for joyful, heartfelt moments.",
        category: ["customized","budget-friendly"]
    },
    {
        id: 11,
        name: "011 - Ballooned Blossom Surprise",
        price: 1400,
        image: "assets/thirteen.webp",
        description: "A cheerful floral box accented with balloons, perfect for joyful celebrations.",
        category: "customized"
    },
    {
        id: 12,
        name: "012 - Azure Romantic Crate",
        price: 1500,
        image: "assets/fourteen.webp",
        description: "Elegant blue and white blooms styled with gourmet treats in a rustic box.",
        category: ["birthday","chocolate-bouquet"]
    },
    {
        id: 13,
        name: "013 - Heirloom Petal Mandala",
        price: 700,
        image: "assets/fifteen.webp",
        description: "An intricate circular floral design crafted as a timeless showpiece.",
        category: ["customized","budget-friendly"]
    },
    {
        id: 14,
        name: "014 - Crisp Rupees Money Bouquet",
        price: 3500,
        image: "assets/sixteen.webp",
        description: "An impressive presentation bouquet artistically arranged with Indian rupee notes.",
        category: ["customized"]
    },
    {
        id: 15,
        name: "015 - Forever Us Bouquet",
        price: 3800,
        image: "assets/forever.webp",
        description: "Romantic red roses blended with photos, chocolates, and a soft keepsake for lasting memories.",
        category: ["polaroids-bouquet","wedding"]
    },
    {
        id: 16,
        name: "016 - Memories in Bloom",
        price: 1800,
        image: "assets/nineteen.webp",
        description: "A personalized photo bouquet woven with fresh florals to celebrate cherished moments.",
        category: ["polaroids-bouquet","budget-friendly"]
    },
    {
        id: 17,
        name: "017 - Golden Heart Indulgence",
        price: 6000,
        image: "assets/21.webp",
        description: "A luxurious heart-shaped arrangement of red roses and Ferrero Rocher chocolates.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 18,
        name: "018 - Velvet Rose Noir",
        price: 2500,
        image: "assets/22.webp",
        description: "Classic red roses wrapped in elegant black for a bold, timeless expression of love.",
        category: ["birthday","wedding"]
    },
    {
        id: 19,
        name: "019 - Purple Sweet Symphony",
        price: 2500,
        image: "assets/23.webp",
        description: "Soft florals paired with Cadbury Dairy Milk chocolates for a sweet and charming surprise.",
        category: "chocolate-bouquet"
    },
    {
        id: 20,
        name: "020 - Kinder Joy Celebration Wrap",
        price: 1200,
        image: "assets/24.webp",
        description: "A fun and delightful bouquet filled with Kinder Joy treats, perfect for cheerful gifting.",
        category: "chocolate-bouquet"
    },
    {
        id: 21,
        name: "021 - Blush Tulip Whisper",
        price: undefined,
        image: "assets/25.webp",
        description: "Soft pink and white tulips wrapped in elegance for a gentle, graceful gesture.",
        category: ["birthday","wedding"],
        prebook: true
    },
    {
        id: 22,
        name: "022 - Cuddle Carnival Bouquet",
        price: 3800,
        image: "assets/26.webp",
        description: "An adorable arrangement of plush teddies crafted to spread smiles and warmth.",
        category: ["birthday","customized","teddy-bouquet"]
    },
    {
        id: 23,
        name: "023 - Crimson Chocolate Charm",
        price: 3800,
        image: "assets/27.webp",
        description: "Red roses paired with chocolate sticks for a rich and romantic surprise.",
        category: "chocolate-bouquet"
    },
    {
        id: 24,
        name: "024 - Lily & Rose Symphony",
        price: 4500,
        image: "assets/28.webp",
        description: "Elegant white lilies and roses arranged for timeless beauty and celebration.",
        category: ["wedding"]
    },
    {
        id: 25,
        name: "025 - Chocolate Rose Indulgence",
        price: 2800,
        image: "assets/29.webp",
        description: "A rich bouquet of chocolates and red roses crafted for sweet, romantic moments.",
        category: "chocolate-bouquet"
    },
    {
        id: 26,
        name: "026 - Pink Princess Pamper Box",
        price: 2200,
        image: "assets/30.webp",
        description: "A charming pink-themed gift bouquet with beauty treats and floral accents.",
        category: ["perfume-bouquet","customized"]
    },
    {
        id: 27,
        name: "027 - Strength & Grace Tribute Bouquet",
        price: 1500,
        image: "assets/31.webp",
        description: "A heartfelt tribute bouquet celebrating inspiring women with personalized photos, chocolates, and radiant blooms.",
        category: ["polaroids-bouquet","birthday"]
    },
    {
        id: 28,
        name: "028 - Sweet Milk Peda Bouquet",
        price: 700,
        image: "assets/beda.webp",
        description: "A delightful sweet-treat bouquet featuring traditional milk pedas and wafers paired with cheerful yellow roses.",
        category: "budget-friendly"
    },
    {
        id: 29,
        name: "029 - Red Rose Bouquet",
        price: 1200,
        image: "assets/flo.webp",
        description: "A timeless arrangement of deep red roses, perfect for love and special moments.",
        category: "customized"
    },
    {
        id: 30,
        name: "030 - Red Rose Bouquet with Cake",
        price: 1800,
        image: "assets/combo.webp",
        description: "Fresh red roses paired with a delicious cake to make celebrations extra special.",
        category: "customized"
    },
    {
        id: 31,
        name: "031 - 50 Rs Money Bouquet (x100)",
        price: 3500,
        image: "assets/50rs.webp",
        description: "A grand arrangement featuring one hundred crisp 50-rupee notes, perfect for celebrating special moments.",
        category: "money-bouquet"
    },
    {
        id: 32,
        name: "032 - 20 Rs Money Bouquet (x100)",
        price: 3500,
        image: "assets/20rs.webp",
        description: "An eye-catching arrangement featuring one hundred crisp 20-rupee notes for memorable gifting.",
        category: "money-bouquet"
    },
    {
        id: 33,
        name: "033 - Golden Chocolate Bouquet",
        price: 5000,
        image: "assets/gold.webp",
        description: "A luxurious arrangement of premium gold-wrapped chocolates crafted for sweet celebrations.",
        category: "chocolate-bouquet"
    },
    {
        id: 34,
        name: "034 - Hot Wheels & Rose Bouquet",
        price: 2200,
        image: "assets/HW.webp",
        description: "A dynamic gift bouquet combining collectible Hot Wheels cars with vibrant red roses.",
        category: "hot-wheels"
    },
    {
        id: 35,
        name: "035 - 100 Rs Money Bouquet (x100 with Chocolates)",
        price: 4000,
        image: "assets/100rs.webp",
        description: "An extravagant bouquet combining one hundred crisp 100-rupee notes with delicious chocolates.",
        category: ["money-bouquet"]
    },
    {
        id: 36,
        name: "036 - Beige Polaroid Memory Bouquet",
        price: 1200,
        image: "assets/beige.webp",
        description: "A stylish beige-wrapped bouquet showcasing your cherished Polaroid photos amidst floral accents.",
        category: "polaroids-bouquet"
    },
    {
        id: 37,
        name: "037 - Red Polaroid Memory Bouquet",
        price: 1200,
        image: "assets/red.webp",
        description: "A romantic red-wrapped bouquet showcasing your favorite Polaroid memories with elegant blooms.",
        category: "polaroids-bouquet"
    },
    {
        id: 38,
        name: "038 - Forever in Bloom",
        price: 1800,
        image: "assets/onnu.webp",
        description: "A timeless rose bouquet capturing your love story in every frame.",
        category: ["polaroids-bouquet","wedding"]
    },
    {
        id: 39,
        name: "039 - Pure Moments",
        price: 2500,
        image: "assets/rendu.webp",
        description: "Elegant whites and heartfelt memories woven into one bouquet.",
        category: ["polaroids-bouquet","wedding"]
    },
    {
        id: 40,
        name: "040 - Sweetheart Surprise",
        price: 3200,
        image: "assets/moonu.webp",
        description: "Chocolates, cuddles, and captured moments of love.",
        category: ["polaroids-bouquet","wedding"]
    },
    {
        id: 41,
        name: "041 - Our Beautiful Journey",
        price: 1900,
        image: "assets/naalu.webp",
        description: "A floral celebration of family, love, and togetherness.",
        category: ["polaroids-bouquet","wedding"]
    },
    {
        id: 42,
        name: "042 - Break for Love",
        price: 4500,
        image: "assets/anju.webp",
        description: "A playful bouquet packed with sweetness and smiles.",
        category: ["chocolate-bouquet","birthday","teddy-bouquet"]
    },
    {
        id: 43,
        name: "043 - Luxury Celebration Bouquet",
        price: 7000,
        image: "assets/wine.webp",
        description: "A premium floral arrangement blending elegant roses and wine to create a memorable experience.",
        category: ["birthday","customized"]
    },
    {
        id: 44,
        name: "044 - Hot Wheels Pack of 4",
        price: 3800,
        image: "assets/hotw.webp",
        description: "A thrilling bouquet specially crafted for Hot Wheels fans featuring four collectible cars.",
        category: "hot-wheels"
    },
    {
        id: 45,
        name: "045 - Mini KitKat Delight",
        price: 300,
        image: "assets/chocor.webp",
        description: "A sweet, compact bouquet featuring crispy KitKat chocolate bars.",
        category: ["chocolate-bouquet","budget-friendly"]
    },
    {
        id: 46,
        name: "046 - Mini Hot Wheels Racer Pack",
        price: 800,
        image: "assets/swheels.webp",
        description: "A charming gift bouquet featuring a collectible Hot Wheels die-cast car and floral accents.",
        category: ["hot-wheels","budget-friendly"]
    },
    {
        id: 47,
        name: "047 - Single Rose Elegance",
        price: 100,
        image: "assets/rose.webp",
        description: "A timeless, minimalist bouquet crafted with a single pristine red rose.",
        category: "budget-friendly"
    },
    {
        id: 48,
        name: "048 - Mini Batman Surprise Bouquet",
        price: 900,
        image: "assets/bat.webp",
        description: "A thrilling themed bouquet featuring an authentic Batman collectible figurine.",
        category: ["hot-wheels","budget-friendly"]
    },
    {
        id: 49,
        name: "049 - Golden Sunflower Delight",
        price: 500,
        image: "assets/sun.webp",
        description: "A radiant sunflower bouquet, perfect for spreading warmth and happiness.",
        category: "budget-friendly"
    },
    {
        id: 50,
        name: "050 - Crimson Rose Harmony",
        price: 500,
        image: "assets/violet.webp",
        description: "A romantic blend of deep red roses and soft violet blooms, crafted for heartfelt moments.",
        category: ["budget-friendly"]
    },
    {
        id: 51,
        name: "051 - Multi Chocolates & Pikachu Bouquet",
        price: 2000,
        image: "assets/pika.webp",
        description: "Delicious assorted chocolates paired with an adorable plush Pikachu.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 52,
        name: "052 - Golden Memory & Chocolate Bouquet",
        price: 3800,
        image: "assets/ggold.webp",
        description: "A luxurious bouquet featuring golden chocolates and custom Polaroid memories.",
        category: ["chocolate-bouquet","polaroids-bouquet","birthday"]
    },
    {
        id: 53,
        name: "053 - Sunshine Bloom Bouquet",
        price: 2500,
        image: "assets/mary.webp",
        description: "A radiant bouquet of cheerful, bright blossoms crafted for happy moments.",
        category: ["birthday"]
    },
    {
        id: 54,
        name: "054 - Blush Chocolate Bloom",
        price: 5000,
        image: "assets/full.webp",
        description: "Velvety fresh roses paired with sweet chocolates in an elegant presentation wrap.",
        category: ["chocolate-bouquet","polaroids-bouquet","customized"]
    },
    {
        id: 55,
        name: "055 - Munch Crunchy Delight Bouquet",
        price: 1800,
        image: "assets/munch.webp",
        description: "Crunchy Nestlé Munch chocolate bars paired with delightful floral accents.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 56,
        name: "056 - Personalized Photo Flower Bouquet",
        price: 3200,
        image: "assets/polar.webp",
        description: "A personalized floral bouquet beautifully framing your treasured photo memories.",
        category: ["polaroids-bouquet","customized"]
    },
    {
        id: 57,
        name: "057 - Red Rose & Chocolate Harmony",
        price: 200,
        image: "assets/red-rose.webp",
        description: "A romantic bouquet combining classic red roses and assorted delicious chocolates.",
        category: "budget-friendly"
    },
    {
        id: 58,
        name: "058 - Artificial Rose Bouquet",
        price: 150,
        image: "assets/Artificial-Rose.webp",
        description: "A grand bouquet of 100 artificial roses, crafted for everlasting beauty and unforgettable moments.",
        category: "budget-friendly"
    },
    {
        id: 59,
        name: "059 - Single Pastel Blue Rose Bouquet",
        price: 250,
        image: "assets/Blue-flower.webp",
        description: "Single pastel blue rose with delicate baby's breath in a minimalist cone wrap.",
        category: "budget-friendly"
    },
    {
        id: 60,
        name: "060 - KitKat & Galaxy Chocolate Bouquet",
        price: 1500,
        image: "assets/Chocolate-bout.webp",
        description: "Crispy KitKat bars and Galaxy Flutes paired with red roses in an elegant wrap.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 61,
        name: "061 - Royal Blue Satin Rose Bouquet",
        price: 1000,
        image: "assets/art-blue.webp",
        description: "Handcrafted royal blue satin roses in matte black wrap with a matching satin bow.",
        category: "budget-friendly"
    },
    {
        id: 62,
        name: "062 - Five Satin Rose Elegance Bouquet",
        price: 1000,
        image: "assets/5-rose.webp",
        description: "Five handcrafted satin roses in frosted wrap tied with a rich satin ribbon.",
        category: "budget-friendly"
    },
    {
        id: 63,
        name: "063 - Noir Red Rose Duo Bouquet",
        price: 500,
        image: "assets/Elegant-Rose.webp",
        description: "Two velvety red roses with baby's breath in matte black gold-trimmed wrap.",
        category: "budget-friendly"
    },
    {
        id: 64,
        name: "064 - Enchanted Purple Orchid Bouquet",
        price: 500,
        image: "assets/ench-blue.webp",
        description: "Purple orchids arranged with fresh greens in a layered lilac wrap and cord bow.",
        category: "budget-friendly",
        prebook: true
    },
    {
        id: 65,
        name: "065 - Frosted White Single Red Rose",
        price: 180,
        image: "assets/white-backrose.webp",
        description: "Classic single red rose crowned with baby's breath in a frosted white wrap.",
        category: "budget-friendly"
    },
    {
        id: 66,
        name: "066 - Eternal Satin Rose Bouquet",
        price: 180,
        image: "assets/Eternal-Rose.webp",
        description: "Everlasting red satin rose in blush gold-bordered wrap with a red ribbon.",
        category: "budget-friendly"
    },
    {
        id: 67,
        name: "067 - Traditional Earring Gift Bouquet",
        price: 500,
        image: "assets/Grab.webp",
        description: "An adorable gift bouquet presenting gorgeous traditional earrings on a personalized portrait card.",
        category: "budget-friendly"
    },
    {
        id: 68,
        name: "068 - Pure Love Rose Bouquet",
        price: 500,
        image: "assets/pec.webp",
        description: "Fresh red roses surrounded by abundant baby's breath, gracefully wrapped in pastel pink paper.",
        category: "budget-friendly"
    },
    {
        id: 69,
        name: "069 - Mini Kinder Joy Surprise Bouquet",
        price: 180,
        image: "assets/Kinder-joy.webp",
        description: "Adorable mini bouquet with a Kinder Joy, baby's breath, and red ribbon.",
        category: ["budget-friendly","chocolate-bouquet"]
    },
    {
        id: 70,
        name: "070 - Petite Crimson Rose Bouquet",
        price: 300,
        image: "assets/Mini-flower.webp",
        description: "Charming mini bouquet featuring vibrant red blooms, baby's breath, and a red ribbon.",
        category: "budget-friendly"
    },
    {
        id: 71,
        name: "071 - Rustic Sunflower Duo Bouquet",
        price: 800,
        image: "assets/Simple-sun.webp",
        description: "Radiant sunflowers paired with delicate baby's breath in a warm, rustic kraft paper wrap.",
        category: "budget-friendly"
    },
    {
        id: 72,
        name: "072 - Lay's Snack Attack Bouquet",
        price: 1000,
        image: "assets/Snack-attack.webp",
        description: "Fun, crunchy snack bouquet packed with Lay's potato chips and Pringles.",
        category: "budget-friendly"
    },
    {
        id: 73,
        name: "073 - Pink Gerbera Daisy Bouquet",
        price: 500,
        image: "assets/pink-sunflower.webp",
        description: "Pink gerbera daisies with baby's breath in pastel pink gold-bordered wrap.",
        category: "budget-friendly"
    },
    {
        id: 74,
        name: "074 - Royal Red Anniversary Bouquet",
        price: 8500,
        image: "assets/anniversary.webp",
        description: "Luxurious heart of premium red roses crafted to celebrate timeless love.",
        category: ["wedding"]
    },
    {
        id: 75,
        name: "075 - Blush Romance Box",
        price: 50000,
        image: "assets/cake.webp",
        description: "A stunning gradient of red, pink, and white roses arranged in a luxury round box.",
        category: ["luxury"]
    },
    {
        id: 76,
        name: "076 - Scarlet Birthday Bloom",
        price: 3500,
        image: "assets/custom.webp",
        description: "Deep red roses wrapped in elegant black paper, perfect for birthdays and milestones.",
        category: ["birthday"]
    },
    {
        id: 77,
        name: "077 - Golden Heart Delight",
        price: 80000,
        image: "assets/chocorose.webp",
        description: "Premium red roses surrounding a heart of Ferrero Rocher delights for a rich romantic gesture.",
        category: ["luxury","chocolate-bouquet"]
    },
    {
        id: 78,
        name: "078 - Pastel Garden Symphony",
        price: 2500,
        image: "assets/enchant.webp",
        description: "A vibrant harmony of fresh roses and seasonal blooms arranged in soft pastel hues.",
        category: "birthday"
    },
    {
        id: 79,
        name: "079 - Midnight Glow Elegance",
        price: 4500,
        image: "assets/lflow.webp",
        description: "Soft ivory roses wrapped in black luxury paper and illuminated with warm fairy lights.",
        category: "birthday"
    },
    {
        id: 80,
        name: "080 - Heart Within Heart",
        price: 80000,
        image: "assets/yrose.webp",
        description: "Bold red roses embracing a white heart to express endless love.",
        category: "luxury"
    },
    {
        id: 81,
        name: "081 - Blushing Grace",
        price: 4200,
        image: "assets/pinkr.webp",
        description: "Delicate pink roses wrapped in pastel elegance, expressing gentle affection and grace.",
        category: ["birthday","wedding"]
    },
    {
        id: 82,
        name: "082 - Crimson Celebration Wrap",
        price: 10500,
        image: "assets/brose.webp",
        description: "A dramatic black wrap filled with premium red roses, designed for bold romantic declarations.",
        category: ["luxury","birthday"]
    },
    {
        id: 83,
        name: "083 - The Grand Passion Dome",
        price: 100000,
        image: "assets/arab.webp",
        description: "An extravagant dome of handpicked red roses, making a grand and passionate statement.",
        category: "luxury"
    },
    {
        id: 84,
        name: "084 - Blush Pink Delight",
        price: 3500,
        image: "assets/pink.webp",
        description: "An extravagant and delicate arrangement of blush pink roses wrapped in soft elegance.",
        category: "birthday"
    },
    {
        id: 87,
        name: "087 - Forever Rose Bouquet",
        price: 400,
        image: "assets/roseeter.webp",
        description: "A thoughtful, everlasting rose gift designed to cherish unforgettable moments.",
        category: "budget-friendly"
    },
    {
        id: 88,
        name: "088 - Pink Rose Paper Bouquet",
        price: 500,
        image: "assets/ribbonr.webp",
        description: "Elegant handcrafted paper roses adorned with delicate butterfly accents.",
        category: "budget-friendly"
    },
    {
        id: 89,
        name: "089 - Little Racer Surprise",
        price: 2200,
        image: "assets/teddywheel.webp",
        description: "A cute plush teddy paired with Hot Wheels cars and cool blue roses.",
        category: ["hot-wheels","teddy-bouquet"]
    },
    {
        id: 93,
        name: "093 - Rosy Chocolate Delight",
        price: 1500,
        image: "assets/pinkrose.webp",
        description: "Fresh pink roses paired with premium chocolates for a delightfully sweet surprise.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 94,
        name: "094 - Lavender Whisper",
        price: 500,
        image: "assets/purple.webp",
        description: "A single handcrafted lavender rose enveloped in an elegant presentation wrap.",
        category: "budget-friendly"
    },
    {
        id: 96,
        name: "096 - Speed & Sweetness",
        price: 1600,
        image: "assets/HOT.webp",
        description: "A thrilling Hot Wheels car paired with delicious chocolates and blue roses.",
        category: ["hot-wheels"]
    },
    {
        id: 97,
        name: "097 - Saiyan Warrior Bloom",
        price: 450,
        image: "assets/goku.webp",
        description: "An anime-inspired bouquet celebrating the legendary Saiyan spirit of Kakarot.",
        category: "budget-friendly"
    },
    {
        id: 99,
        name: "099 - Basket of Love",
        price: 4200,
        image: "assets/basket.webp",
        description: "Fresh red roses arranged with greenery in a classic wicker basket.",
        category: ["birthday"]
    },
    {
        id: 100,
        name: "100 - Royal Love Mix",
        price: 3800,
        image: "assets/yrrose.webp",
        description: "Vibrant assorted roses wrapped with festive elegance for celebratory occasions.",
        category: ["birthday"]
    },
    {
        id: 101,
        name: "101 - Rustic Red Rose Bouquet",
        price: 1000,
        image: "assets/abc.webp",
        description: "Earthy dried red roses wrapped in rustic charm for a vintage romantic feel.",
        category: "budget-friendly"
    },
    {
        id: 102,
        name: "102 - Yellow Single Rose Bouquet",
        price: 300,
        image: "assets/smallrose.webp",
        description: "A single radiant yellow rose styled in a premium black wrap for friendship and joy.",
        category: "budget-friendly"
    },
    {
        id: 103,
        name: "103 - Perfume Surprise Bouquet",
        price: 4500,
        image: "assets/perfume.webp",
        description: "Beautiful blooms paired with luxury fragrances, creating the perfect gift for any special moment.",
        category: ["perfume-bouquet"]
    },
    {
        id: 104,
        name: "104 - Classic White Rose Wedding Bouquet",
        price: 3500,
        image: "assets/wed1.webp",
        description: "A classic bridal bouquet of pristine white roses beautifully wrapped for wedding ceremonies.",
        category: "wedding"
    },
    {
        id: 105,
        name: "105 - Rustic Autumn Rose Bouquet",
        price: 7500,
        image: "assets/wed4.webp",
        description: "A rustic autumn wedding bouquet with dried wheat and orange roses.",
        category: ["wedding"]
    },
    {
        id: 106,
        name: "106 - Blue Hydrangea Maska Bouquet",
        price: 8500,
        image: "assets/wed6.webp",
        description: "A classic wedding bouquet featuring large blue hydrangeas and white roses.",
        category: ["wedding"]
    },
    {
        id: 107,
        name: "107 - Boho Pampas Grass Bouquet",
        price: 7500,
        image: "assets/wed7.webp",
        description: "A trendy boho wedding bouquet with dried pampas grass and bleached ferns.",
        category: ["wedding"]
    },
    {
        id: 108,
        name: "108 - Tropical Orchid Bouquet",
        price: 5500,
        image: "assets/orchid.webp",
        description: "A vibrant tropical wedding bouquet with pink and orange orchids.",
        category: ["wedding"]
    },
    {
        id: 109,
        name: "109 - Ramzan Celebration Money Bouquet",
        price: 3200,
        image: "assets/ramzan.webp",
        description: "A grand money bouquet beautifully crafted for festive Ramzan celebrations.",
        category: ["money-bouquet"]
    },
    {
        id: 110,
        name: "110 - Midnight Racer's Dream",
        price: 3800,
        image: "assets/hotw1.webp",
        description: "Black-wrapped bouquet featuring baby's breath and classic Hot Wheels cars.",
        category: ["hot-wheels"]
    },
    {
        id: 111,
        name: "111 - Azure Porsche Elegance",
        price: 2000,
        image: "assets/hotw2.webp",
        description: "Vibrant blue roses paired with a sleek Porsche model in translucent wrap.",
        category: ["hot-wheels"]
    },
    {
        id: 112,
        name: "112 - Romantic Speedway Memories",
        price: 3200,
        image: "assets/hotw3.webp",
        description: "Red roses combined with custom Polaroid memories and fast Hot Wheels cars.",
        category: ["hot-wheels"]
    },
    {
        id: 113,
        name: "113 - Royal Blue Crowned Racer",
        price: 2200,
        image: "assets/hotw4.webp",
        description: "Deep blue roses with a golden crown and silver Hot Wheels models.",
        category: ["hot-wheels"]
    },
    {
        id: 114,
        name: "114 - Skyline Track Bouquet",
        price: 4500,
        image: "assets/hot5.webp",
        description: "Sky-blue presentation featuring Hot Wheels cars nestled among white and blue roses.",
        category: ["hot-wheels"]
    },
    {
        id: 115,
        name: "115 - Sweet Speed Chocolate Mix",
        price: 2500,
        image: "assets/hot6.webp",
        description: "Popular Snickers and M&Ms paired with colorful Hot Wheels cars in mint wrap.",
        category: ["hot-wheels"]
    },
    {
        id: 116,
        name: "116 - Blue Rose Hot Wheels Bouquet",
        price: 3200,
        image: "assets/hot7.webp",
        description: "Bold blue roses wrapped with a sleek Hot Wheels car for car lovers.",
        category: ["hot-wheels"]
    },
    {
        id: 117,
        name: "117 - Fast & Furious Special Bouquet",
        price: 4000,
        image: "assets/hot8.webp",
        description: "Speed meets style — a dramatic bouquet featuring exclusive Fast & Furious Hot Wheels cars.",
        category: ["hot-wheels"]
    },
    {
        id: 118,
        name: "118 - Black Theme Hot Wheels Bouquet",
        price: 1200,
        image: "assets/hot9.webp",
        description: "Sleek black-wrapped bouquet featuring classic Hot Wheels cars for the ultimate car enthusiast.",
        category: ["hot-wheels"]
    },
    {
        id: 119,
        name: "119 - Retro Gold Speedway",
        price: 1200,
        image: "assets/hot10.webp",
        description: "Retro Hot Wheels cars paired with bright blue roses in gold-accented wrap.",
        category: ["hot-wheels","customized"]
    },
    {
        id: 120,
        name: "120 - Hot Wheels Rose Special Bouquet",
        price: 3500,
        image: "assets/hot11.webp",
        description: "A special bouquet pairing vibrant roses with exciting Hot Wheels cars for a unique gift.",
        category: ["hot-wheels"]
    },
    {
        id: 121,
        name: "121 - 100 Rs Money Bouquet with Blue Roses (x50)",
        price: 2800,
        image: "assets/100rupeeblue.webp",
        description: "An impressive bouquet combining fifty crisp 100-rupee notes with striking blue roses.",
        category: ["money-bouquet"]
    },
    {
        id: 122,
        name: "122 - Choco Delight Bouquet",
        basePrice: 3500,
        get price() { return this.basePrice; },
        image: "assets/allcho2.jpeg",
        description: "A delicious assortment of favorite chocolates beautifully wrapped for any sweet occasion.",
        category: ["chocolate-bouquet"],
        options: [
            { name: "Add Greeting Card", price: 50, type: "checkbox" },
            { name: "Extra Chocolates (+3 pcs)", price: 180, type: "checkbox" },
            { name: "Premium Gift Wrap", price: 100, type: "checkbox" }
        ]
    },
    {
        id: 123,
        name: "123 - All Chocolates Grand Bouquet",
        basePrice: 2800,
        get price() { return this.basePrice; },
        image: "assets/allchocolate.jpeg",
        description: "A rich collection of assorted gourmet chocolates arranged with love in elegant packaging.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 124,
        name: "124 - Lotte Choco Pie Bouquet",
        price: 2000,
        image: "assets/choco_pie.jpeg",
        description: "A fun and sweet bouquet packed with soft, marshmallow-filled Lotte Choco Pies.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 125,
        name: "125 - KitKat & Silk Chocolate Bouquet",
        price: 3000,
        image: "assets/kitkat&silk.jpeg",
        description: "A luscious combination of crispy KitKat bars and velvety Cadbury Dairy Milk Silk.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 126,
        name: "126 - Classic Dairy Milk Bouquet",
        price: 350,
        image: "assets/ruba.jpeg",
        description: "A timeless chocolate bouquet filled with beloved Cadbury Dairy Milk bars.",
        category: ["budget-friendly","chocolate-bouquet"]
    },
    {
        id: 127,
        name: "127 - 50 Rs Heart Design Money Bouquet (x50)",
        price: 2800,
        image: "assets/50rs heart design.webp",
        description: "A creative money bouquet artistically shaped into a heart using fifty crisp 50-rupee notes.",
        category: ["money-bouquet"]
    },
    {
        id: 128,
        name: "128 - 50 Rs Money Bouquet with Red Roses",
        price: 1400,
        image: "assets/50rs_with red rose.webp",
        description: "A romantic arrangement blending fresh red roses with crisp 50-rupee currency notes.",
        category: ["money-bouquet"]
    },
    {
        id: 129,
        name: "129 - All Indian Currency & White Flower Bouquet",
        price: 1200,
        image: "assets/All rs whiteflower.webp",
        description: "A grand celebration bouquet featuring diverse Indian currency denominations paired with white florals.",
        category: ["money-bouquet","customized"]
    },
    {
        id: 130,
        name: "130 - Currency & Crimson Roses Money Bouquet",
        price: 900,
        image: "assets/money1.webp",
        description: "Folded 50 and 100 rupee notes accented with red roses in black wrap.",
        category: ["money-bouquet","budget-friendly","customized"]
    },
    {
        id: 131,
        name: "131 - Currency Mandala & Glitter Rose Bouquet",
        price: 3500,
        image: "assets/money2.webp",
        description: "A magnificent radial money mandala crafted with multi-denomination notes and a shimmering glitter rose center.",
        category: ["money-bouquet","customized"]
    },
    {
        id: 132,
        name: "132 - KitKat & Cash Celebration Cake",
        price: 6300,
        image: "assets/money3.webp",
        description: "Tiered celebration arrangement with KitKat bars, 50-rupee notes, and peach-pink roses.",
        category: ["money-bouquet","chocolate-bouquet","customized"]
    },
    {
        id: 133,
        name: "133 - Crimson Roses & 200 Rupees Cash Bouquet",
        price: 2300,
        image: "assets/money4.webp",
        description: "Vibrant red roses artistically woven with folded 200-rupee notes in a dramatic black presentation wrap.",
        category: ["money-bouquet","customized"]
    },
    {
        id: 134,
        name: "134 - Grand 100 Notes Cash Bloom Bouquet",
        price: 4000,
        image: "assets/money5.webp",
        description: "A spectacular grand starburst bouquet featuring 100 folded currency notes centered with vibrant red roses.",
        category: ["money-bouquet"]
    },
    {
        id: 135,
        name: "135 - Trending 100 Rupees Cash Bouquet (x20)",
        price: 800,
        image: "assets/trending 100rs bouquet.webp",
        description: "A trending money bouquet crafted with twenty crisp 100-rupee notes and tasteful accents.",
        category: ["money-bouquet","budget-friendly","customized"]
    },
    {
        id: 136,
        name: "136 - Premium 500 Rupees Money Bouquet (x20)",
        price: 1000,
        image: "assets/500rs money bouquet.webp",
        description: "A luxurious money bouquet crafted with twenty pristine 500-rupee notes in an opulent wrap.",
        category: ["money-bouquet","budget-friendly","customized"]
    },
    {
        id: 137,
        name: "137 - Hot Wheels & LA Cap Combo Bouquet",
        price: 3500,
        image: "assets/hotwheel cap.webp",
        description: "Streetwear gift bouquet featuring an LA cap, Hot Wheels cars, and satin roses.",
        category: ["hot-wheels"]
    },
    {
        id: 138,
        name: "138 - Hot Wheels & Sunflower Kraft Bouquet",
        price: 2200,
        image: "assets/hotwheels sun.webp",
        description: "Cheerful sunflower paired with Hot Wheels cars and chocolates in kraft wrap.",
        category: ["hot-wheels"]
    },
    {
        id: 139,
        name: "139 - Nike Streetwear & Cap Gift Bouquet",
        price: 1900,
        image: "assets/nick gift bouquet.webp",
        description: "Streetwear gift bouquet featuring Nike accessories, rolled crew socks, and an LA cap.",
        category: ["birthday","customized"]
    },
    {
        id: 140,
        name: "140 - Hot Wheels & Hershey's Gift Hamper",
        price: 3500,
        image: "assets/hw hersheys.webp",
        description: "Gift hamper with Hot Wheels cars, Hershey's chocolates, red roses, and photo frame.",
        category: ["hot-wheels"]
    },
    {
        id: 141,
        name: "141 - Mixed Indian Currency Bouquet",
        price: 3500,
        image: "assets/all rs.webp",
        description: "A lavish money bouquet combining various Indian currency denominations with vibrant blooms.",
        category: ["money-bouquet","customized"]
    },
    {
        id: 142,
        name: "142 - Elegant 500 Rupees Floral Cash Bouquet",
        price: 3500,
        image: "assets/500 only.webp",
        description: "An opulent floral cash bouquet featuring pristine 500-rupee notes paired with elegant floral accents.",
        category: ["money-bouquet"]
    },
    {
        id: 143,
        name: "143 - His & Hers Hot Wheels & Kinder Joy Twin Bouquet",
        price: 1800,
        image: "assets/couple bouquet.webp",
        description: "Couple's twin bouquet pairing a blue Hot Wheels bouquet with pink Kinder Joy.",
        category: ["hot-wheels","chocolate-bouquet"]
    },
    {
        id: 144,
        name: "144 - Superbike Enthusiast Floral Bouquet",
        price: 5200,
        image: "assets/bike bouquet.webp",
        description: "Die-cast superbike model surrounded by bold red roses and a radiant sunflower.",
        category: ["birthday"]
    },
    {
        id: 145,
        name: "145 - Red Hot Wheels & Satin Roses Wrap",
        price: 3800,
        image: "assets/red hw.webp",
        description: "Black-wrapped bouquet showcasing red Hot Wheels cars, satin roses, and white florals.",
        category: ["hot-wheels"]
    },
    {
        id: 146,
        name: "146 - Spider-Man & Hot Wheels Action Bouquet",
        price: 4200,
        image: "assets/hw with spiderman.webp",
        description: "Action-packed bouquet with a Spider-Man plush, Hot Wheels, Hershey's, and blue roses.",
        category: ["hot-wheels"]
    },
    {
        id: 147,
        name: "147 - Premium Polaroids & Floral Bouquet",
        basePrice: 2800,
        get price() { return this.basePrice; },
        image: "assets/pola1.webp",
        description: "Luxurious surprise bouquet featuring custom photos, small gifts, and fresh floral elements.",
        category: ["polaroids-bouquet","customized"],
        options: [
            { name: "Print 5 Extra Photos", price: 150, type: "checkbox" },
            { name: "Add Fairy Lights", price: 200, type: "checkbox" },
            { name: "Premium Frame Stand", price: 250, type: "checkbox" }
        ]
    },
    {
        id: 148,
        name: "148 - Black-Themed Chocolate & Photo Bouquet",
        price: 1500,
        image: "assets/pola2.webp",
        description: "Black-themed bouquet combining rich chocolates and photo memories with a sweet twist.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 149,
        name: "149 - Blush Pink Romance Photo Bouquet",
        price: 2800,
        image: "assets/pola3.webp",
        description: "A soft pink bouquet decorated with photos and delicate flowers, ideal for romantic occasions.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 150,
        name: "150 - Minimalist Black Polaroid Bouquet",
        price: 500,
        image: "assets/pola4.webp",
        description: "A minimal yet stylish black wrap bouquet with neatly arranged memories for a modern look.",
        category: ["polaroids-bouquet","budget-friendly"]
    },
    {
        id: 151,
        name: "151 - Deluxe Colorful Photo Celebration",
        price: 3200,
        image: "assets/pola5.webp",
        description: "A rich and colorful bouquet packed with photos and decorative elements, perfect for big celebrations.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 152,
        name: "152 - Red Ribbon Polaroid Elegance",
        price: 2200,
        image: "assets/pola6.webp",
        description: "A classy bouquet tied with a bold red ribbon, featuring carefully arranged polaroid memories.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 153,
        name: "153 - Midnight Elegance Photo Bouquet",
        price: 1800,
        image: "assets/pola7.webp",
        description: "Elegant dark-themed bouquet with neatly arranged polaroid memories for a classy gift.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 154,
        name: "154 - Red Roses & Captured Moments",
        price: 2000,
        image: "assets/pola8.webp",
        description: "A romantic bouquet featuring red roses and captured memories, symbolizing love and deep emotions.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 155,
        name: "155 - Subtle Floral Photo Arrangement",
        price: 1500,
        image: "assets/pola9.webp",
        description: "Clean, modern bouquet with subtle florals and neatly arranged photos.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 156,
        name: "156 - Vibrant Mixed Florals & Photos",
        price: 2500,
        image: "assets/pola10.webp",
        description: "A vibrant mix of colorful flowers and memories, perfect for birthdays and joyful occasions.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 157,
        name: "157 - Standing Blush Floral Photo Frame",
        price: 1500,
        image: "assets/pola11.webp",
        description: "Standing bouquet with soft pink flowers and photo frames for decorative display.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 158,
        name: "158 - Golden Sunset Polaroid Arrangement",
        price: 1800,
        image: "assets/pola12.webp",
        description: "Warm-toned bouquet inspired by sunset vibes, combining golden wrapping and cherished moments.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 159,
        name: "159 - Miniature Soft Pink Photo Bouquet",
        price: 1000,
        image: "assets/pola13.webp",
        description: "Adorable mini bouquet in soft pink, perfect for sweet surprises.",
        category: ["polaroids-bouquet","budget-friendly"]
    },
    {
        id: 160,
        name: "160 - Printed Photos & Floral Touches",
        price: 1500,
        image: "assets/nira1.webp",
        description: "Printed photos and elegant floral touches for birthdays and surprises.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 161,
        name: "161 - Luxurious Pink Theme Photo Bouquet",
        price: 1500,
        image: "assets/nira2.webp",
        description: "Luxurious pink-themed bouquet with elegant photos and flowers.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 162,
        name: "162 - Cream Wrap Premium Polaroid Bouquet",
        price: 2000,
        image: "assets/nira3.webp",
        description: "Cream wrap with polaroid pictures for a premium aesthetic look.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 163,
        name: "163 - Ruby Red Roses & Memories",
        price: 2800,
        image: "assets/nira4.webp",
        description: "Red-themed bouquet with photos and roses for unforgettable moments.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 164,
        name: "164 - Modern Black Wrap Photo Display",
        price: 2200,
        image: "assets/nira5.webp",
        description: "Stylish black wrap with modern design and personalized photos.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 165,
        name: "165 - Calming Pastel Photo Bouquet",
        price: 1500,
        image: "assets/nira6.webp",
        description: "Soft pastel tones with photos for a calm and elegant vibe.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 166,
        name: "166 - Joyful Pink Memories Bouquet",
        price: 2000,
        image: "assets/nira7.webp",
        description: "Vibrant pink bouquet with joyful memories for celebrations.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 167,
        name: "167 - Sky Blue Floral Photo Arrangement",
        price: 2000,
        image: "assets/nira8.webp",
        description: "Blue-themed bouquet with photos and flowers for beautiful memories.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 168,
        name: "168 - Rustic Brown Roses & Memories",
        price: 2000,
        image: "assets/nira9.webp",
        description: "Rustic brown wrap with roses and photos for heartfelt gifting.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 169,
        name: "169 - Golden Wrap Floral & Photo Bouquet (Combo Offer)",
        price: 2500,
        image: "assets/nira10.webp",
        description: "A golden-toned wrap featuring precious photo memories and elegant floral accents.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 170,
        name: "170 - Maroon Blooms & Premium Perfume",
        price: 4200,
        image: "assets/niran1.webp",
        description: "Fresh blooms paired with premium fragrance in rich maroon tones.",
        category: ["perfume-bouquet"]
    },
    {
        id: 171,
        name: "171 - Soft Pink Nail Polish & Florals",
        price: 3500,
        image: "assets/niran2.webp",
        description: "Elegant flowers with premium nail polishes in soft pink wrap.",
        category: ["customized"]
    },
    {
        id: 172,
        name: "172 - Gourmet Chocolates & Red Roses Box",
        price: 7000,
        image: "assets/niran4.webp",
        description: "Gourmet chocolates with fresh flowers in rich red wrap.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 173,
        name: "173 - Floral Box with Personalized Photos",
        price: 3200,
        image: "assets/niran5.webp",
        description: "Soft roses and personalized photos in an elegant floral box.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 174,
        name: "174 - Pink & White Roses Perfume Box",
        price: 25000,
        image: "assets/niran6.webp",
        description: "Luxurious perfume with pink and white roses in a black box.",
        category: ["perfume-bouquet","luxury"]
    },
    {
        id: 175,
        name: "175 - Blush Pink Luxury Photo Box",
        price: 25000,
        image: "assets/niran7.webp",
        description: "Blush pink flowers and photos arranged in a luxury box.",
        category: ["perfume-bouquet","luxury"]
    },
    {
        id: 176,
        name: "176 - Soft Pink Roses Floral Dome",
        price: 3800,
        image: "assets/niran8.webp",
        description: "Personalized dome with soft pink roses — a timeless keepsake.",
        category: ["perfume-bouquet"]
    },
    {
        id: 177,
        name: "177 - Beauty Essentials & Roses Collection",
        price: 35000,
        image: "assets/niran9.webp",
        description: "Roses with beauty essentials for makeup lovers.",
        category: ["perfume-bouquet","luxury"]
    },
    {
        id: 178,
        name: "178 - Pink Roses Sweetheart Bundle",
        price: 5500,
        image: "assets/niran10.webp",
        description: "Pink roses with thoughtful add-ons to express love and care.",
        category: ["perfume-bouquet"]
    },
    {
        id: 179,
        name: "179 - Red Roses Passion Gift Hamper",
        price: 7200,
        image: "assets/niran11.webp",
        description: "Red roses with chocolates and gifts in one perfect bundle.",
        category: ["perfume-bouquet"]
    },
    {
        id: 180,
        name: "180 - Red & White Roses Photo Bouquet",
        price: 2500,
        image: "assets/niran12.webp",
        description: "Red and white roses paired with your precious photo memories.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 181,
        name: "181 - Lavender Yardley & Chocolate Bouquet",
        price: 3200,
        image: "assets/niran13.webp",
        description: "Lavender-themed bouquet with chocolates and decorative flowers.",
        category: ["customized","chocolate-bouquet"]
    },
    {
        id: 182,
        name: "182 - Blush Beauty & Chocolates Bundle",
        price: 4200,
        image: "assets/niran14.webp",
        description: "Blush pink bouquet with beauty products, chocolates, and cute gifts.",
        category: ["customized","chocolate-bouquet"]
    },
    {
        id: 183,
        name: "183 - Gold & Blush Photo Chocolates Bouquet",
        price: 2500,
        image: "assets/niran15.webp",
        description: "Gold and blush pink bouquet with photos, chocolates, and flowers.",
        category: ["customized","chocolate-bouquet"]
    },
    {
        id: 184,
        name: "184 - Classic Red Rose Floral Wrap",
        price: 3800,
        image: "assets/niran17.webp",
        description: "Fresh roses in elegant red wrap, symbolizing love and passion.",
        category: ["perfume-bouquet"]
    },
    {
        id: 185,
        name: "185 - Royal Blue Nivea Grooming Bouquet",
        price: 2000,
        image: "assets/img3.webp",
        description: "Nivea Men grooming products with chocolates in royal blue wrap.",
        category: ["birthday","customized","perfume-bouquet"]
    },
    {
        id: 186,
        name: "186 - White & Gold Men's Care Bouquet",
        price: 2000,
        image: "assets/img4.webp",
        description: "Men's hair care products with flowers in white and gold wrap.",
        category: ["birthday","customized"]
    },
    {
        id: 187,
        name: "187 - Black & Gold Chanel Luxury Bouquet",
        price: 2000,
        image: "assets/img5.webp",
        description: "Chanel luxury products with silk roses in black and gold wrap.",
        category: ["perfume-bouquet","customized"]
    },
    {
        id: 188,
        name: "188 - Gucci Bloom & Ferrero Rocher Wrap",
        price: 2000,
        image: "assets/img6.webp",
        description: "Ferrero Rocher and Gucci Bloom perfume in elegant kraft wrap.",
        category: ["perfume-bouquet"]
    },
    {
        id: 189,
        name: "189 - Holographic Perfume & Godiva Bouquet",
        price: 2000,
        image: "assets/img7.webp",
        description: "Dreamy holographic bouquet with perfume, Godiva, and fairy lights.",
        category: ["perfume-bouquet","customized"]
    },
    {
        id: 190,
        name: "190 - Fresh Roses, Cash & Chocolates",
        price: 2000,
        image: "assets/nirma1.webp",
        description: "Fresh roses, chocolates, and money in one unique bouquet.",
        category: ["money-bouquet","chocolate-bouquet","customized"]
    },
    {
        id: 191,
        name: "191 - Fresh Florals & Premium Perfume",
        price: 2000,
        image: "assets/nirma2.webp",
        description: "Luxurious bouquet combining fresh flowers with the allure of a premium fragrance.",
        category: ["perfume-bouquet","customized"]
    },
    {
        id: 192,
        name: "192 - KitKat Romantic Twist Bouquet",
        price: 1000,
        image: "assets/nirma3.webp",
        description: "A charming KitKat chocolate bouquet wrapped with red blooms for a sweet romantic gesture.",
        category: ["chocolate-bouquet","budget-friendly"]
    },
    {
        id: 193,
        name: "193 - Custom Friends Polaroid Bouquet",
        price: 3800,
        image: "assets/nirma4.webp",
        description: "A customized Polaroid photo bouquet created to celebrate cherished friendships and special milestones.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 194,
        name: "194 - KitKat Sweet Romance Bouquet",
        price: 1000,
        image: "assets/nirma5.webp",
        description: "A delightful KitKat chocolate bouquet styled with romantic accents for your special someone.",
        category: ["chocolate-bouquet","budget-friendly"]
    },
    {
        id: 195,
        name: "195 - Black Wrap Roses & Chocolates",
        price: 3200,
        image: "assets/t1.webp",
        description: "Black-wrapped bouquet with red roses, baby's breath, and chocolates.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 196,
        name: "196 - Beige Wrap Chanel Roses Bouquet",
        price: 2000,
        image: "assets/t2.webp",
        description: "Beige bouquet with cream roses, Chanel items, and gold cosmetics.",
        category: ["perfume-bouquet"]
    },
    {
        id: 197,
        name: "197 - Milka & Milky Way Purple Bouquet",
        price: 3000,
        image: "assets/t3.webp",
        description: "Purple-pink bouquet with Milka and Milky Way chocolates.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 198,
        name: "198 - Black Wrap Bears & Heart Balloons",
        price: 6000,
        image: "assets/t4.webp",
        description: "Black bouquet with red heart balloons, teddy bear, roses, and chocolates.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 199,
        name: "199 - Grand Black Wrap Red Roses",
        price: 6500,
        image: "assets/t5.webp",
        description: "Large black bouquet of red roses and assorted chocolates.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 200,
        name: "200 - Gucci & Burberry Fragrance Box",
        price: 2000,
        image: "assets/t6.webp",
        description: "Luxury black box with Gucci, Burberry fragrances, chocolates, and white flowers.",
        category: ["perfume-bouquet"]
    },
    {
        id: 201,
        name: "201 - Purple Wrap Lavender & Makeup",
        price: 2000,
        image: "assets/t7.webp",
        description: "Purple-wrapped bouquet with lavender, blush roses, and makeup.",
        category: ["perfume-bouquet"]
    },
    {
        id: 202,
        name: "202 - Pink Roses & Premium Beauty Wrap",
        price: 2000,
        image: "assets/t8.webp",
        description: "Pink roses with baby's breath and premium beauty brands in a soft pink wrap.",
        category: ["perfume-bouquet"]
    },
    {
        id: 203,
        name: "203 - Purple Teddy & Gifts Flower Box",
        price: 2000,
        image: "assets/t9.webp",
        description: "Purple teddy bear with gifts, snow globe, jewelry, chocolates, and flowers.",
        category: ["perfume-bouquet"]
    },
    {
        id: 204,
        name: "204 - Black Wrap Red Roses & Skincare",
        price: 2000,
        image: "assets/t10.webp",
        description: "Red roses with luxury skincare and makeup in dramatic black paper.",
        category: ["perfume-bouquet"]
    },
    {
        id: 205,
        name: "205 - Soft Pink Dior Beauty Bouquet",
        price: 2000,
        image: "assets/t11.webp",
        description: "Bouquet with Dior, luxury beauty items, roses, and chocolates in soft pink.",
        category: ["perfume-bouquet"]
    },
    {
        id: 206,
        name: "206 - All-Black Coca-Cola & Candy Bouquet",
        price: 4500,
        image: "assets/t12.webp",
        description: "All-black bouquet with Coca-Cola bottles, KitKat, Snickers, and chocolates.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 207,
        name: "207 - Kinder Joy & KitKat Photo Bouquet",
        price: 3000,
        image: "assets/t13.webp",
        description: "Personalized birthday bouquet with photos, Kinder Joy, KitKat, and roses.",
        category: ["chocolate-bouquet","polaroids-bouquet","customized"]
    },
    {
        id: 208,
        name: "208 - Hot Wheels Money & KitKat Luxury Bouquet",
        price: 5500,
        image: "assets/a1.webp",
        description: "Navy bouquet with 10+ Hot Wheels cars, KitKat bars, snacks, and currency notes.",
        category: ["hot-wheels"]
    },
    {
        id: 209,
        name: "209 - Hot Wheels Daisy Bouquet",
        price: 2500,
        image: "assets/a2.webp",
        description: "Kraft-wrapped daisy bouquet with classic Stingray and DeLorean Hot Wheels cars.",
        category: ["hot-wheels"]
    },
    {
        id: 210,
        name: "210 - Adventure Force Snack Attack Bouquet",
        price: 4500,
        image: "assets/a3.webp",
        description: "Vibrant bouquet packed with Adventure Force cars, Cheetos, Snickers, and fun snacks.",
        category: ["hot-wheels"]
    },
    {
        id: 211,
        name: "211 - Red Rose Noir Bouquet",
        price: 2500,
        image: "assets/patr1.webp",
        description: "Deep red roses with baby's breath in black matte wrap and red ribbon.",
        category: ["birthday"]
    },
    {
        id: 212,
        name: "212 - Ferrero Rocher Peach Bloom Bouquet",
        price: 2500,
        image: "assets/patr3.webp",
        description: "Peach and cream bouquet overflowing with ~18 Ferrero Rocher chocolates, baby's breath, and fern leaves.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 213,
        name: "213 - Happy Birthday Ferrero Mini Bouquet",
        price: 1500,
        image: "assets/patr4.webp",
        description: "Petite sage green bouquet with Ferrero Rocher, birthday topper, and lace bow.",
        category: ["chocolate-bouquet","birthday"]
    },
    {
        id: 214,
        name: "214 - Make Over Cosmetics Bouquet",
        price: 2000,
        image: "assets/patr5.webp",
        description: "Black linen bouquet with Make Over cosmetics, peach daisies, and heart balloon.",
        category: ["perfume-bouquet"]
    },
    {
        id: 215,
        name: "215 - Black & Gold Elegance Bouquet",
        price: 2000,
        image: "assets/patr6.webp",
        description: "Tall black matte fan bouquet with blush roses, Ferrero Rocher, and gold bow.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 216,
        name: "216 - Teddy Bear Rose & Ferrero Bouquet",
        price: 2500,
        image: "assets/patr7.webp",
        description: "Pink and gold bouquet with dusty pink roses, Ferrero Rocher, and white teddy.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 217,
        name: "217 - Just For You Ferrero Noir Bouquet",
        price: 2800,
        image: "assets/patr8.webp",
        description: "Black matte bouquet with blush silk roses and a Gucci Bloom perfume.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 218,
        name: "218 - KitKat Black Gold Bouquet",
        price: 2000,
        image: "assets/patr9.webp",
        description: "Black and gold bouquet with KitKat chocolates, blush roses, and gold ribbon.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 219,
        name: "219 - Kinder Rose Bouquet",
        price: 2000,
        image: "assets/patr10.webp",
        description: "Soft pink kraft bouquet blending fresh pink roses and Kinder chocolates.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 220,
        name: "220 - Nude Luxe Beauty & Cake Pop Bouquet",
        price: 2000,
        image: "assets/patr11.webp",
        description: "Nude-toned bouquet with luxury beauty items, cake pops, and blush silk roses.",
        category: ["polaroids-bouquet","customized"]
    },
    {
        id: 221,
        name: "221 - Pink Glam Beauty Bouquet",
        price: 2000,
        image: "assets/patr12.webp",
        description: "Soft pink bouquet with luxury beauty items, blush silk roses, and pink ribbon.",
        category: ["perfume-bouquet"]
    },
    {
        id: 222,
        name: "222 - GRWM Twin Beauty Bouquet",
        price: 2000,
        image: "assets/b13.webp",
        description: "Black matte bouquet with gourmet chocolates, luxury beauty products, and blush roses.",
        category: ["perfume-bouquet"]
    },
    {
        id: 223,
        name: "223 - Huda Beauty & Gucci Luxe Bouquet",
        price: 2000,
        image: "assets/patr14.webp",
        description: "Luxurious black matte bouquet featuring curated Huda Beauty and Gucci cosmetics.",
        category: ["perfume-bouquet"]
    },
    {
        id: 224,
        name: "224 - Cadbury Rose Bouquet",
        price: 2800,
        image: "assets/patr15.webp",
        description: "Soft pink bouquet with fresh pink roses and sweet Cadbury chocolates.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 225,
        name: "225 - Whispers of Love",
        price: 5800,
        image: "assets/masca.webp",
        description: "A gentle blend of colorful blooms and mascara beauty treats arranged in perfect harmony.",
        category: ["wedding","customized"]
    },
    {
        id: 226,
        name: "226 - Dairy Milk Chocolate Bouquet",
        price: 3800,
        image: "assets/patr16.webp",
        description: "A delightful bouquet of Cadbury Dairy Milk chocolates wrapped in elegant presentation paper.",
        category: ["chocolate-bouquet","customized"]
    },
    {
        id: 227,
        name: "227 - Luxe Makeup Bloom Bouquet",
        price: 7500,
        image: "assets/patr17.webp",
        description: "Premium cosmetics elegantly arranged with blooms — a glamorous gift for beauty lovers.",
        category: ["customized","perfume-bouquet"]
    },
    {
        id: 228,
        name: "228 - Prestige Beauty Bouquet",
        price: 8500,
        image: "assets/patr18.webp",
        description: "High-end cosmetic brands beautifully arranged with fresh florals for the ultimate glam gift.",
        category: ["customized","perfume-bouquet"]
    },
    {
        id: 229,
        name: "229 - Signature Cosmetics Bouquet",
        price: 9500,
        image: "assets/patr19.webp",
        description: "A curated signature cosmetic bouquet blending beauty essentials with elegant floral styling.",
        category: ["customized","perfume-bouquet"]
    },
    {
        id: 230,
        name: "230 - Grand Beauty Celebration Bouquet",
        price: 10500,
        image: "assets/patrr20.webp",
        description: "A grand statement of luxury — premium cosmetics and blooms crafted for grand celebrations.",
        category: ["customized","perfume-bouquet","luxury"]
    },
    {
        id: 231,
        name: "231 - Elite Cosmetics Floral Bouquet",
        price: 11500,
        image: "assets/patr21.webp",
        description: "Top-tier cosmetics nestled with elegant flowers — the most exquisite beauty gift bouquet.",
        category: ["customized","perfume-bouquet","luxury"]
    },
    {
        id: 232,
        name: "232 - Spring Bloom Arrangement",
        price: 3800,
        image: "assets/thush2.webp",
        description: "A fresh and vibrant floral arrangement bursting with seasonal blooms for every occasion.",
        category: ["customized","birthday","wedding"]
    },
    {
        id: 233,
        name: "233 - Pastel Garden Bouquet",
        price: 4500,
        image: "assets/thus3.webp",
        description: "Soft pastel flowers elegantly wrapped — a timeless floral gift for weddings and birthdays.",
        category: ["customized","birthday","wedding"]
    },
    {
        id: 234,
        name: "234 - Classic Floral Wrap",
        price: 5000,
        image: "assets/thush4.webp",
        description: "A classic, beautifully wrapped floral bouquet perfect for any celebration or heartfelt gift.",
        category: ["customized","birthday","wedding"]
    },
    {
        id: 235,
        name: "235 - Grand Luxury Floral Centrepiece (Only Pre-Booking)",
        price: 12000,
        image: "assets/thush10.webp",
        description: "An exquisite large-scale luxury floral centrepiece — the pinnacle of gifting elegance.",
        category: ["customized","birthday","wedding","luxury"],
        prebook: true
    },
    {
        id: 236,
        name: "236 - Ivory Blossom Bouquet",
        price: 3800,
        image: "assets/thush11.webp",
        description: "Elegant ivory and white blossoms arranged with grace — perfect for weddings and celebrations.",
        category: ["customized","birthday","wedding"]
    },
    {
        id: 237,
        name: "237 - Hot Wheels & Fresh Floral Harmony",
        price: 4000,
        image: "assets/box.webp",
        description: "A fun and unique gift bouquet pairing collectible Hot Wheels cars with vibrant fresh blossoms.",
        category: ["birthday","hot-wheels"]
    },
    {
        id: 238,
        name: "238 - Hot Wheels & Floral Surprise",
        price: 600,
        image: "assets/box1.webp",
        description: "A delightful combination of Hot Wheels and fresh floral arrangements for a unique gift experience.",
        category: ["budget-friendly","hot-wheels"]
    },
    {
        id: 239,
        name: "239 - Hot Wheels & Flowers Extravaganza",
        price: 3800,
        image: "assets/box2.webp",
        description: "Extravagant gift featuring assorted Hot Wheels cars and a stunning floral bouquet.",
        category: ["hot-wheels"]
    },
    {
        id: 240,
        name: "240 - Hot Wheels & Floral Delight",
        price: 3800,
        image: "assets/box6.webp",
        description: "Delightful birthday set combining Hot Wheels cars with fresh seasonal flowers.",
        category: ["hot-wheels"]
    },
    {
        id: 241,
        name: "241 - Hot Wheels Fantasy Car Bouquet",
        price: 1800,
        image: "assets/box7.webp",
        description: "Whimsical bouquet featuring fantasy Hot Wheels cars and vibrant floral arrangements.",
        category: ["hot-wheels"]
    },
    {
        id: 242,
        name: "242 - Hot Wheels Red Car Collection Bouquet",
        price: 3800,
        image: "assets/box8.webp",
        description: "Striking bouquet showcasing red Hot Wheels cars paired with elegant floral accents.",
        category: ["hot-wheels"]
    },
    {
        id: 243,
        name: "243 - Hot Wheels & Batman Funko Pop Bouquet",
        price: 2500,
        image: "assets/box9.webp",
        description: "A unique collector's bouquet featuring Hot Wheels cars and an authentic Batman Funko Pop figurine.",
        category: ["customized","hot-wheels"]
    },
    {
        id: 244,
        name: "244 - Teddy Bloom Delight Bouquet",
        basePrice: 3200,
        get price() { return this.basePrice; },
        image: "assets/tedd1.webp",
        description: "A cute mix of teddy, pastel roses, and chocolates wrapped with love.",
        category: ["teddy-bouquet"],
        options: [
            { name: "Upgrade Teddy (Larger)", price: 300, type: "checkbox" },
            { name: "Add Chocolates", price: 150, type: "checkbox" },
            { name: "Add Greeting Card", price: 50, type: "checkbox" }
        ]
    },
    {
        id: 245,
        name: "245 - Sweet Love Surprise",
        price: 3800,
        image: "assets/tedd2.webp",
        description: "Roses, chocolates, and a cuddly teddy packed into one adorable bouquet.",
        category: ["teddy-bouquet","chocolate-bouquet"]
    },
    {
        id: 246,
        name: "246 - Choco Teddy Bliss Bouquet",
        price: 4500,
        image: "assets/tedd3.webp",
        description: "A dreamy bouquet filled with chocolates, soft blooms, and teddy charm.",
        category: ["teddy-bouquet","chocolate-bouquet"]
    },
    {
        id: 247,
        name: "247 - Blue Hug Bouquet",
        price: 3200,
        image: "assets/tedd4.webp",
        description: "A soft blue teddy bouquet with chocolates and floral elegance.",
        category: ["teddy-bouquet","chocolate-bouquet"]
    },
    {
        id: 248,
        name: "248 - Pastel Love Bear Bouquet (Combo Offer)",
        price: 2500,
        image: "assets/tedd5.webp",
        description: "A dreamy pastel bouquet with an adorable teddy bear and sweet chocolate touches.",
        category: ["teddy-bouquet"]
    },
    {
        id: 249,
        name: "249 - Crimson Teddy & Choco Bloom Bouquet",
        price: 3200,
        image: "assets/tedd6.webp",
        description: "Cute plush teddy bouquet paired with chocolates and red roses for sweet surprises.",
        category: ["teddy-bouquet"]
    },
    {
        id: 250,
        name: "250 - Lavender Teddy Bloom Bouquet",
        price: 2800,
        image: "assets/tedd7.webp",
        description: "A soft pastel floral bouquet with a cuddly teddy bear crafted for elegant gifting.",
        category: ["teddy-bouquet"]
    },
    {
        id: 251,
        name: "251 - Blush Bear Bouquet",
        price: 2800,
        image: "assets/tedd8.webp",
        description: "Delicate pink roses and a plush teddy arranged in a dreamy pastel bouquet design.",
        category: ["teddy-bouquet"]
    },
    {
        id: 252,
        name: "252 - Royal Love Teddy Bouquet",
        price: 4800,
        image: "assets/tedd9.webp",
        description: "Red roses with a crowned teddy and heart accent for romantic occasions.",
        category: ["teddy-bouquet"]
    },
    {
        id: 253,
        name: "253 - Graduation Teddy Bouquet",
        price: 2800,
        image: "assets/tedd10.webp",
        description: "Graduation-themed teddy bouquet with elegant white floral touches.",
        category: ["teddy-bouquet"]
    },
    {
        id: 254,
        name: "254 - Peach Teddy Charm Bouquet",
        price: 2800,
        image: "assets/tedd11.webp",
        description: "A soft peach wrap bouquet featuring a cute teddy bear and delicate floral accents.",
        category: ["teddy-bouquet"]
    },
    {
        id: 255,
        name: "255 - Chocolate Teddy Treat Bouquet",
        price: 3500,
        image: "assets/tedd12.webp",
        description: "Chocolate-filled bouquet with a pink teddy for the perfect sweet gift.",
        category: ["teddy-bouquet","chocolate-bouquet"]
    },
    {
        id: 256,
        name: "256 - Sunny Herald Bouquet",
        price: 450,
        image: "assets/mag.webp",
        description: "Brighten any moment with our delightful Sunny Herald floral bouquet.",
        category: ["budget-friendly"]
    },
    {
        id: 257,
        name: "257 - Kinder Joy Celebration Elegance",
        price: 3800,
        image: "assets/KINDER.webp",
        description: "Black kraft bouquet with golden accents and blue ribbon for Kinder Joy surprises.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 258,
        name: "258 - Passion Peak Magenta Dream",
        price: 950,
        image: "assets/redsun.webp",
        description: "A vibrant magenta bouquet, perfect for passionate declarations, celebrations, or making someone feel special.",
        category: ["budget-friendly"]
    },
    {
        id: 259,
        name: "259 - Bangle Delight",
        price: 4200,
        image: "assets/bang.jpeg",
        description: "A bouquet specially made up for women who loves bangle",
        category: ["teddy-bouquet", "customized"]
    },
    {
        id: 260,
        name: "260 - Cash & Bloom Luxury Money Bouquet",
        price: 2500,
        image: "assets/cashbloom.webp",
        description: "Luxurious blend of fresh roses, chocolates, and currency notes for special celebrations.",
        category: ["customized", "money-bouquet", "chocolate-bouquet", "luxury", "birthday"]
    },
    {
        id: 261,
        name: "261 - Ferrero Rocher & Crimson Rose Kraft Bouquet",
        price: 1800,
        image: "assets/ken1.jpg",
        description: "Golden Ferrero Rocher paired with red roses and baby's breath in kraft wrap.",
        category: ["chocolate-bouquet"]  
    },
    {
        id: 262,
        name: "262 - Royal Purple Mega Chocolate Trio Bouquet",
        price: 2200,
        image: "assets/ken2.jpg",
        description: "Grand mix of Dairy Milk, KitKat, and Ferrero Rocher in royal purple wrap.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 263,
        name: "263 - Sunflower & Lavender Rosette Photo Bouquet",
        price: 1800,
        image: "assets/ken3.jpg",
        description: "Cherished polaroid photos paired with handcrafted purple roses and a sunflower in floral print wrap.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 264,
        name: "264 - Pink Lilies & Cherished Moments Photo Bouquet",
        price: 3200,
        image: "assets/ken4.jpg",
        description: "Vibrant pink lilies and personalized polaroid photos elegantly wrapped in frosted blush paper.",
        category: ["polaroids-bouquet"]
    },
    {
        id: 265,
        name: "265 - Royal Sapphire Silk & Ferrero Rose Bouquet",
        price: 3200,
        image: "assets/kenn.webp",
        description: "White roses, Dairy Milk Silk, and Ferrero Rocher in shimmering royal blue wrap.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 266,
        name: "266 - Iris Blue Carnation & Peach Rose Grand Bouquet",
        price: 2500,
        image: "assets/kenn2.webp",
        description: "Pink carnations, peach roses, and purple statice in iris blue wrap with gold bow.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 267,
        name: "267 - Royal Purple Anniversary Hamper & Polaroid Bouquet",
        price: 6500,
        image: "assets/kenn3.webp",
        description: "Royal purple floral hamper with fairy lights, polaroids, topper, and mini cakes.",
        category: ["polaroids-bouquet","chocolate-bouquet"]
    },
    {
        id: 268,
        name: "268 - Golden Rocher Pink Rosette Blossom Bouquet",
        price: 2500,
        image: "assets/kenn4.webp",
        description: "Golden Ferrero Rocher chocolates nestled in handcrafted pink rosettes, wrapped in blush and crimson paper.",
        category: ["chocolate-bouquet", "birthday"]
    },
    {
        id: 269,
        name: "269 - Classic Crimson Rose & Baby's Breath Gold-Trimmed Bouquet",
        price: 1000,
        image: "assets/kenn5.webp",
        description: "Fresh red roses paired with white baby's breath, wrapped in gold-trimmed frosted champagne paper.",
        category: ["budget-friendly"]
    },
    {
        id: 270,
        name: "270 - Pikachu & Oxidized Jhumka Jewellery Bouquet",
        price: 2500,
        image: "assets/kenn6.webp",
        description: "Playful Pikachu centerpiece with green mums, baby's breath, and assorted statement jhumkas.",
        category: ["birthday"]
    },
    {
        id: 271,
        name: "271 - Grand Assorted Chocolate & Sweet Treats Bouquet",
        price: 1800,
        image: "assets/kenn7.webp",
        description: "Indulgent mix of KitKat, Dairy Milk, Munch, and Kinder in cream wrap.",
        category: ["chocolate-bouquet", "birthday"]
    },
    {
        id: 272,
        name: "272 - Blushing Bunny & Pastel Sakura Blossom Bouquet",
        price: 2800,
        image: "assets/kenn8.webp",
        description: "Plush bunny with pink cherry blossoms and pastel roses in frosted blush wrap.",
        category: ["teddy-bouquet", "birthday"]
    },
    {
        id: 273,
        name: "273 - Royal ₹50 Currency Spiral & Velvet Rose Money Bouquet",
        price: 4999,
        image: "assets/kenn9.webp",
        description: "Opulent ₹50 note spiral framed by crimson and black roses in gold-trimmed wrap.",
        category: ["money-bouquet", "customized"]
    },
    {
        id: 274,
        name: "274 - Grand Multi-Tier Chocolate Cake Tower & Lily Duo",
        price: 10000,
        image: "assets/ken1.webp",
        description: "Multi-tier KitKat, Ferrero Rocher, and Dairy Milk tower paired with a lily bouquet.",
        category: ["chocolate-bouquet", "luxury"]
    },
    {
        id: 275,
        name: "275 - Luxury iPhone Surprise & KitKat Fan Bouquet",
        price: 2999,
        image: "assets/ken2.webp",
        description: "Surprise smartphone display framed by KitKat chocolates and baby's breath in marble wrap.",
        category: ["chocolate-bouquet", "customized", "birthday"]
    },
    {
        id: 276,
        name: "276 - Pastel Daisy, Peach Rose & Cadbury Rocher Bouquet",
        price: 2800,
        image: "assets/keni.webp",
        description: "White daisies, peach roses, Dairy Milk, and Ferrero Rocher in ivory wrap.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 277,
        name: "277 - Royal Blue Anniversary Polaroid & KitKat Bouquet",
        price: 1800,
        image: "assets/keni3.webp",
        description: "Personalized couple Polaroids, KitKat chocolates, and couple figurine in royal blue wrap.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 278,
        name: "278 - Luminous Glow Bunny & Traditional Jhumka Bouquet",
        price: 2500,
        image: "assets/keni4.webp",
        description: "Warm glowing bunny centerpiece surrounded by oxidized silver and gold jhumkas.",
        category: ["birthday"]
    },
    {
        id: 279,
        name: "279 - Blushing Pink Plush Penguin & Peony Rose Bouquet",
        price: 3200,
        image: "assets/keni5.webp",
        description: "Pink plush penguin nestled in magenta roses and peonies in frosted pink wrap.",
        category: ["birthday", "teddy-bouquet"]
    },
    {
        id: 280,
        name: "280 - Grand Ferrero Rocher & Golden Gypsophila Dome Bouquet",
        price: 4200,
        image: "assets/keni6.webp",
        description: "Grand dome of Ferrero Rocher, yellow baby's breath, and eucalyptus in geometric wrap.",
        category: ["chocolate-bouquet"]
    },
    {
        id: 281,
        name: "281 - Surprise Pink Luxury Gift Box & Blossom Wand Bouquet",
        price: 1999,
        image: "assets/keni7.webp",
        description: "Blush-pink luxury gift box elevated among cherry blossoms with a satin-wrapped handle.",
        category: ["customized"]
    },
    {
        id: 282,
        name: "282 - Golden Promise Bouquet(AI Recreated)",
        price: 3499,
        image: "assets/goldd.webp",
        description: "Opulent gold arrangement with shimmering florals, filigree butterflies, and 'Engaged Forever' heart.",
        category: ["customized"]
    },
    {
        id: 283,
        name: "283 - Gerbera & Assorted Chocolate Bouquet",
        price: 3500,
        image: "assets/recent.webp",
        description: "Ferrero Rocher, KitKat, and Dairy Milk paired with fresh pastel florals.",
        category: ["chocolate-bouquet", "birthday"]
    },
    {
        id: 284,
        name: "284 - Royal Purple Chocolate Bouquet",
        price: 3800,
        image: "assets/DIARY.webp",
        description: "Dairy Milk chocolates, Silk Bubbly, and baby's breath in black-white wrap with purple ribbon.",
        category: ["chocolate-bouquet"]

    },
    {
        id: 285,
        name: "285 - Golden Elegance Dried Flower Bouquet",
        price: 10000,
        image: "assets/GOLDEN.webp",
        description: "Dried flowers, baby's breath, and golden accents in luxurious bronze-gold wrap for birthdays.",
        category: ["birthday"]
    },
    {
        id: 286,
        name: "286 - Royal Heritage Jhumka Bouquet",
        price: 3800,
        image: "assets/jum1.webp",
        description: "14 pairs of oxidized gold and silver jhumkas in white gold-trimmed wrap.",
        category: ["jhumka-bouquet"]
    },
    {
        id: 287,
        name: "287 - Midnight Rose & Jhumka Birthday Bouquet",
        price: 2200,
        image: "assets/jum2.webp",
        description: "6 pairs of jhumkas with red roses, baby's breath, and Happy Birthday card.",
        category: ["jhumka-bouquet", "birthday"]
    },
    {
        id: 288,
        name: "288 - Blush Garden Jhumka Bouquet",
        price: 2000,
        image: "assets/jum3.webp",
        description: "8 pairs of colorful oxidized and gold jhumkas with baby's breath in blush wrap.",
        category: ["jhumka-bouquet"]
    },
    {
        id: 289,
        name: "289 - Sweetheart Jhumka & KitKat Hamper Bouquet",
        price: 3500,
        image: "assets/jum4.webp",
        description: "13 pairs of statement jhumkas, 2 KitKats, hair clips, and scrunchie in pink wrap.",
        category: ["jhumka-bouquet", "chocolate-bouquet"]
    },
    {
        id: 290,
        name: "290 - Vintage Love Oxidized Jhumka Bouquet",
        price: 1800,
        image: "assets/jum5.webp",
        description: "6 pairs of oxidized silver jhumkas with baby's breath in 'You are my LOVE' wrap.",
        category: ["jhumka-bouquet"]
    },
    {
        id: 291,
        name: "291 - Lavender Mist Oxidized Jhumka Bouquet",
        price: 3000,
        image: "assets/jum6.webp",
        description: "12 pairs of oxidized silver jhumkas with baby's breath in layered lavender-purple wrap.",
        category: ["jhumka-bouquet"]
    },
    {
        id: 292,
        name: "292 - Noir & Gold Festive Jhumka Bouquet",
        price: 2800,
        image: "assets/jum7.webp",
        description: "12 pairs of colorful festive jhumkas in sleek black wrap with yellow bow.",
        category: ["jhumka-bouquet"]
    },
    {
        id: 293,
        name: "293 - Ivory & Pearl Pastel Jhumka Bouquet",
        price: 2800,
        image: "assets/jumm1.webp",
        description: "14 pairs of beaded, pearl-drop, and oxidized jhumkas in ivory wrap with pink bow.",
        category: ["jhumka-bouquet"]
    },
    {
        id: 294,
        name: "294 - Champagne Noir Mirror Jhumka Bouquet",
        price: 3800,
        image: "assets/jumm2.webp",
        description: "10 pairs of oxidized silver mirror-work jhumkas with baby's breath in black-gold wrap.",
        category: ["jhumka-bouquet"]
    },
    {
        id: 295,
        name: "295 - Pure White Pastel Jhumka & Drop Bouquet",
        price: 2200,
        image: "assets/jumm3.webp",
        description: "14 pairs of handcrafted beaded jhumkas and drops in white wrap with pink bow.",
        category: ["jhumka-bouquet"]
    }

];
const counters = document.querySelectorAll(".trust-card h3");

counters.forEach(counter => {
  let target = counter.innerText;
  let count = 0;

  let update = () => {
    if (count < parseInt(target)) {
      count += Math.ceil(parseInt(target) / 50);
      counter.innerText = count + "+";
      setTimeout(update, 30);
    } else {
      counter.innerText = target;
    }
  };

  update();
});

// ================== GA4 EVENT TRACKING ==================
// gtag queues events even while the Google Analytics library is still loading.
function trackGAEvent(eventName, parameters = {}) {
    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, parameters);
    }
}

// Track direct WhatsApp links such as the header contact and footer social link.
document.addEventListener('click', event => {
    const whatsappLink = event.target.closest('a[href*="wa.me/"]');
    if (!whatsappLink) return;

    const linkLocation = whatsappLink.classList.contains('announcement-link')
        ? 'announcement_bar'
        : whatsappLink.classList.contains('social-icon')
            ? 'social_link'
            : 'content_link';

    trackGAEvent('whatsapp_click', {
        link_location: linkLocation,
        link_url: whatsappLink.href
    });
});

// Cart is now an array of { product, quantity, selectedOptions, effectivePrice } objects
let cart = [];
let currentCategory = 'all';
let searchTerm = '';
let maxPrice = 100000;
let occasionFilter = 'all';
// Parsed from the search query; null means no price constraint from search
let searchPriceLimit = null;   // numeric cap extracted from query string
let searchPriceInclusive = true; // true = "up to" (<=), false = "under/below" (<)
let selectedProductForModal = null;
let modalQuantity = 1;
// Tracks which options are currently selected inside the open modal
// Format: Set of option names (for checkboxes) or a single name string (for radios per group)
let selectedModalOptions = [];

const productGrid = document.getElementById('product-grid');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.querySelector('.cart-overlay');
const searchInput        = document.getElementById('search-input');         // mobile navbar panel
const desktopSearchInput = document.getElementById('search-input-desktop'); // desktop shop section
const messageInput = document.getElementById('message-input');
const productModal = document.getElementById('product-modal');
const productModalOverlay = document.getElementById('product-modal-overlay');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const orderStatus = document.getElementById('order-status');

function init() {
    setupPageLoader();
    setupMobileMenu();
    setupMobileSearchPanel();
    setupCategoryFilters();
    setupCategoryScrollButtons();
    setupCategoryPillsFlow();
    setupSearchFilters();
    setupProductInteractions();
    setupLightbox();
    setupProductModal();
    setupScrollAnimations();
    setupRipple();
    setupNavbarScroll();
    setupScrollToTop();
    createToastContainer();
    detectLandingPageFilter();
    renderProducts();
    updateCartUI();
    setupFAQ();
    injectProductSchema();
}

// ================== TOAST NOTIFICATION ==================
function createToastContainer() {
    if (document.getElementById('toast-container')) return;
    const container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
}

function showToast(productName, productImage) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'cart-toast';
    toast.innerHTML = `
        <div class="toast-icon">
            <img src="${productImage}" alt="${productName}">
        </div>
        <div class="toast-body">
            <span class="toast-check"><i class="fas fa-check-circle"></i></span>
            <span class="toast-text"><strong>${productName}</strong> added to cart</span>
        </div>
        <button class="toast-view-cart" onclick="toggleCart(true); this.closest('.cart-toast').remove();">
            View Cart
        </button>
        <button class="toast-close" onclick="this.closest('.cart-toast').remove();">&times;</button>
    `;
    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// ================== PAGE LOADER ==================
function setupPageLoader() {
    const loader = document.getElementById('page-loader');
    if (!loader) return;
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 300);
    });
    
    setTimeout(() => loader.classList.add('hidden'), 1500);
}

// ================== SCROLL TO TOP & BOTTOM (DIRECTION-AWARE) ==================
function setupScrollToTop() {
    const scrollTopBtn = document.getElementById('scroll-top');
    const scrollBottomBtn = document.getElementById('scroll-bottom');
    if (!scrollTopBtn && !scrollBottomBtn) return;

    let lastScrollY = window.scrollY;
    let direction = 'up';

    const updateScrollButtons = () => {
        const currentY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const delta = currentY - lastScrollY;

        if (delta > 6) {
            direction = 'down';
            lastScrollY = currentY;
        } else if (delta < -6) {
            direction = 'up';
            lastScrollY = currentY;
        }

        let showTop = false;
        let showBottom = false;

        if (maxScroll > 300) {
            if (currentY <= 120) {
                showBottom = true;
            } else if (currentY >= maxScroll - 120) {
                showTop = true;
            } else if (direction === 'down') {
                showTop = true;
            } else {
                showBottom = true;
            }
        }

        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', showTop);
        }
        if (scrollBottomBtn) {
            scrollBottomBtn.classList.toggle('visible', showBottom);
        }
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateScrollButtons();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    window.addEventListener('resize', updateScrollButtons, { passive: true });
    updateScrollButtons();

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    if (scrollBottomBtn) {
        scrollBottomBtn.addEventListener('click', () => {
            window.scrollTo({
                top: document.documentElement.scrollHeight,
                behavior: 'smooth'
            });
        });
    }
}

function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 40) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

function setupCategoryFilters() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentCategory = button.dataset.category.toLowerCase().trim();
            renderProducts();
        });
    });
}

function setupCategoryScrollButtons() {
    const categoryFilter = document.getElementById('category-filter');
    const scrollLeftBtn = document.getElementById('scroll-left-btn');
    const scrollRightBtn = document.getElementById('scroll-right-btn');

    if (!categoryFilter || !scrollLeftBtn || !scrollRightBtn) return;

    const scrollAmount = 200; // pixels to scroll per click

    // Function to update button states
    function updateButtonStates() {
        const isAtStart = categoryFilter.scrollLeft === 0;
        const isAtEnd = categoryFilter.scrollLeft + categoryFilter.clientWidth >= categoryFilter.scrollWidth - 5;

        scrollLeftBtn.disabled = isAtStart;
        scrollRightBtn.disabled = isAtEnd;
    }

    scrollLeftBtn.addEventListener('click', () => {
        categoryFilter.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        setTimeout(updateButtonStates, 300);
    });

    scrollRightBtn.addEventListener('click', () => {
        categoryFilter.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        setTimeout(updateButtonStates, 300);
    });

    categoryFilter.addEventListener('scroll', updateButtonStates);
    window.addEventListener('resize', updateButtonStates);
    updateButtonStates();
}

// ── Search synonym map ───────────────────────────────────────────────────────
// Maps a query keyword to one or more category slugs or product keywords.
// Add more entries here as needed — no external library required.
const SEARCH_SYNONYMS = {
    'choco':        'chocolate',
    'chocolates':   'chocolate',
    'chocolate':    'chocolate-bouquet',
    'teddy':        'teddy-bouquet',
    'teddies':      'teddy-bouquet',
    'photo':        'polaroids-bouquet',
    'photos':       'polaroids-bouquet',
    'polaroid':     'polaroids-bouquet',
    'memory':       'polaroids-bouquet',
    'memories':     'polaroids-bouquet',
    'money':        'money-bouquet',
    'cash':         'money-bouquet',
    'currency':     'money-bouquet',
    'perfume':      'perfume-bouquet',
    'fragrance':    'perfume-bouquet',
    'scent':        'perfume-bouquet',
    'hotwheels':    'hot-wheels',
    'hot wheel':    'hot-wheels',
    'cars':         'hot-wheels',
    'car':          'hot-wheels',
    'budget':       'budget-friendly',
    'cheap':        'budget-friendly',
    'affordable':   'budget-friendly',
    'luxury':       'luxury',
    'premium':      'luxury',
    'grand':        'luxury',
    'wedding':      'wedding',
    'anniversary':  'wedding',
    'bride':        'wedding',
    'birthday':     'birthday',
    'bday':         'birthday',
    'sunflower':    'sunflower',
    'rose':         'rose',
    'roses':        'rose',
    'tulip':        'tulip',
    'tulips':       'tulip',
    'jhumka':       'jhumka-bouquet',
    'jhumkas':      'jhumka-bouquet',
    'jumka':        'jhumka-bouquet',
    'earring':      'jhumka-bouquet',
    'earrings':     'jhumka-bouquet'
};

/**
 * parseSearchQuery(raw)
 * ----------------------
 * Extracts an optional price constraint and a clean keyword string from a
 * raw search query.  Supports only these explicit patterns — no AI/NLP:
 *
 *   "under 1000"     → price < 1000  (exclusive)
 *   "below 1500"     → price < 1500  (exclusive)
 *   "up to 1000"     → price <= 1000 (inclusive)
 *   "upto 1000"      → price <= 1000 (inclusive)
 *   "maximum 1000"   → price <= 1000 (inclusive)
 *   "max 1000"       → price <= 1000 (inclusive)
 *   "₹1000"          → price <= 1000 (inclusive, prefix rupee symbol)
 *
 * Returns { keywords: string, priceLimit: number|null, inclusive: boolean }
 */
function parseSearchQuery(raw) {
    let q = raw.trim().toLowerCase();

    let priceLimit = null;
    let inclusive  = true;

    // Patterns: (under|below) followed by optional ₹/rs/inr and a number
    const exclusiveRe = /\b(under|below)\s*[₹]?\s*(rs\.?|inr)?\s*(\d+(?:[,.]\d+)*)\b/i;
    // Patterns: (up to|upto|maximum|max) followed by optional ₹/rs/inr and a number
    const inclusiveRe = /\b(up\s*to|upto|maximum|max)\s*[₹]?\s*(rs\.?|inr)?\s*(\d+(?:[,.]\d+)*)\b/i;
    // Bare ₹ prefix: ₹1000 with no operator → treat as inclusive
    const rupeeRe     = /[₹]\s*(\d+(?:[,.]\d+)*)/i;

    let match;
    if ((match = exclusiveRe.exec(q))) {
        priceLimit = parseFloat(match[3].replace(/,/g, ''));
        inclusive  = false;
        q = q.replace(match[0], ' ').trim();
    } else if ((match = inclusiveRe.exec(q))) {
        priceLimit = parseFloat(match[3].replace(/,/g, ''));
        inclusive  = true;
        q = q.replace(match[0], ' ').trim();
    } else if ((match = rupeeRe.exec(q))) {
        priceLimit = parseFloat(match[1].replace(/,/g, ''));
        inclusive  = true;
        q = q.replace(match[0], ' ').trim();
    }

    // Expand synonyms: replace recognised words with their mapped values
    // Sort keys longest-first so multi-word keys ("hot wheel") match before single-word ones
    const synonymKeys = Object.keys(SEARCH_SYNONYMS).sort((a, b) => b.length - a.length);
    for (const key of synonymKeys) {
        const keyRe = new RegExp('\\b' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi');
        if (keyRe.test(q)) {
            q = q.replace(keyRe, SEARCH_SYNONYMS[key]);
        }
    }

    // Collapse extra whitespace left after stripping price phrases
    q = q.replace(/\s{2,}/g, ' ').trim();

    return { keywords: q, priceLimit, inclusive };
}

// ================== MOBILE SEARCH PANEL ==================
function setupMobileSearchPanel() {
    const toggleBtn  = document.getElementById('navbar-search-btn');
    const panel      = document.getElementById('mobile-search-panel');
    const clearBtn   = document.getElementById('mobile-search-clear');
    const closeBtn   = document.getElementById('mobile-search-close-btn');

    if (!toggleBtn || !panel) return;

    function openPanel() {
        panel.classList.add('open');
        toggleBtn.setAttribute('aria-expanded', 'true');
        panel.setAttribute('aria-hidden', 'false');
        // Focus the mobile input after transition
        setTimeout(() => { if (searchInput) searchInput.focus(); }, 200);
    }

    function closePanel() {
        panel.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        panel.setAttribute('aria-hidden', 'true');
    }

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        panel.classList.contains('open') ? closePanel() : openPanel();
    });

    // Close button
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closePanel();
        });
    }

    // Clear button
    if (clearBtn) {
        clearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (searchInput) {
                searchInput.value = '';
                searchInput.dispatchEvent(new Event('input', { bubbles: true }));
            }
            if (desktopSearchInput) desktopSearchInput.value = '';
            searchInput && searchInput.focus();
        });
    }

    // Close panel when tapping outside
    document.addEventListener('click', (e) => {
        if (panel.classList.contains('open') &&
            !panel.contains(e.target) &&
            !toggleBtn.contains(e.target)) {
            closePanel();
        }
    });

    // Close panel on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && panel.classList.contains('open')) closePanel();
    });
}

function setupSearchFilters() {
    // Single handler that parses the query and updates state
    function handleSearch(rawValue) {
        const raw    = rawValue.trim().toLowerCase();
        const parsed = parseSearchQuery(raw);
        searchTerm           = parsed.keywords;
        searchPriceLimit     = parsed.priceLimit;
        searchPriceInclusive = parsed.inclusive;
        renderProducts();
    }

    // Mobile panel input (canonical id="search-input")
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const val = e.target.value;
            // Keep desktop input in sync so they show the same text
            if (desktopSearchInput) desktopSearchInput.value = val;
            handleSearch(val);
        });

        // Scroll to shop when user presses Enter
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const shopEl = document.getElementById('shop');
                if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Desktop input (id="search-input-desktop") — drives the same state
    if (desktopSearchInput) {
        desktopSearchInput.addEventListener('input', (e) => {
            const val = e.target.value;
            // Keep mobile input in sync
            if (searchInput) searchInput.value = val;
            handleSearch(val);
        });
    }
}

function setupProductInteractions() {
    if (!productGrid) {
        return;
    }

    productGrid.addEventListener('click', (event) => {
        const addButton = event.target.closest('.add-btn');

        // Customize and prebook buttons handle their own WhatsApp flows.
        if (addButton && !addButton.classList.contains('customize-wa-btn') && !addButton.classList.contains('prebook-btn')) {
            const id = Number(addButton.dataset.id);
            addToCart(id);
        }
    });
}


function setupLightbox() {
    if (!lightbox || !lightboxImage) {
        return;
    }

    // Use event delegation for dynamic images
    document.addEventListener('click', (event) => {
        const target = event.target.closest('.gallery-image, .product-image');
        if (target && target.tagName === 'IMG') {
            lightboxImage.src = target.src;
            lightbox.classList.add('active');
        }
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
    };

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox || event.target.classList.contains('lightbox-close')) {
            closeLightbox();
        }
    });
}

function setupProductModal() {
    // Close modal with ESC key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeProductModal();
        }
    });

    // Close modal if clicking on overlay
    if (productModalOverlay) {
        productModalOverlay.addEventListener('click', (event) => {
            if (event.target === productModalOverlay) {
                closeProductModal();
            }
        });
    }

    // ── Trackpad / wheel scroll fix ──────────────────────────────────────
    // Lenis captures all wheel events on document. When the modal is open
    // we stop propagation on the modal's scroll container so the wheel
    // delta is consumed by the modal itself and never reaches Lenis/body.
    if (productModal) {
        const stopWheelProp = (e) => {
            // Only intercept when the modal is actually open
            if (!productModal.classList.contains('active')) return;

            const scroller = productModal.querySelector('.modal-content');
            if (!scroller) return;

            const atTop    = scroller.scrollTop === 0;
            const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;

            // Allow the event to bubble only if we're at the boundary and
            // the user is trying to scroll further in that direction
            // (so the page doesn't get stuck). Otherwise, contain it.
            const scrollingUp   = e.deltaY < 0;
            const scrollingDown = e.deltaY > 0;

            if ((atTop && scrollingUp) || (atBottom && scrollingDown)) {
                // At boundary — let it pass so the modal doesn't block page scroll
                return;
            }

            e.stopPropagation();
        };

        productModal.addEventListener('wheel', stopWheelProp, { passive: true });

        // Also prevent touchmove from bubbling (iOS / trackpad touch events)
        productModal.addEventListener('touchmove', (e) => {
            if (productModal.classList.contains('active')) {
                e.stopPropagation();
            }
        }, { passive: true });
    }
}



function setupScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal, .slide-in');
    if (!('IntersectionObserver' in window) || revealElements.length === 0) {
        revealElements.forEach(el => el.classList.add('in-view'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.05,
        rootMargin: '0px 0px 180px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

function setupRipple() {
    document.addEventListener('click', (event) => {
        const target = event.target.closest('.ripple');
        if (!target) {
            return;
        }
        
        // Don't apply ripple to quantity buttons
        if (event.target.closest('.qty-btn')) {
            return;
        }
        
        const circle = document.createElement('span');
        const diameter = Math.max(target.clientWidth, target.clientHeight);
        const radius = diameter / 2;
        const rect = target.getBoundingClientRect();
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - rect.left - radius}px`;
        circle.style.top = `${event.clientY - rect.top - radius}px`;
        circle.classList.add('ripple-effect');

        const existing = target.querySelector('.ripple-effect');
        if (existing) {
            existing.remove();
        }
        target.appendChild(circle);
    });
}


function normalizeCategory(product) {
    const rawCategory = product.category || product.cartegory || '';
    if (Array.isArray(rawCategory)) {
        return rawCategory.map(c => String(c).toLowerCase().trim().replace(/\s+/g, '-'));
    }
    return [String(rawCategory).toLowerCase().trim().replace(/\s+/g, '-')];
}

function renderProducts() {
    if (!productGrid) {
        return;
    }
    const filteredProducts = products.filter(product => {
        const productCategories = normalizeCategory(product);
        const matchesCategory = currentCategory === 'all' || productCategories.includes(currentCategory);
        const matchesOccasion = occasionFilter === 'all' || productCategories.includes(occasionFilter);

        // ── Search keyword matching ──────────────────────────────────────────
        // After parseSearchQuery() strips price phrases and expands synonyms,
        // searchTerm may be empty (price-only query) or hold keywords/slugs.
        const matchesSearch = !searchTerm ||
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            productCategories.some(cat => cat.includes(searchTerm));

        // ── Price matching ───────────────────────────────────────────────────
        // maxPrice: set by any external price-range slider (existing behaviour).
        // searchPriceLimit: extracted from the search query string.
        const price = product.price;
        const priceKnown = price !== undefined && price !== null;
        const matchesMaxPrice = !priceKnown || price <= maxPrice;
        let matchesSearchPrice = true;
        if (searchPriceLimit !== null && priceKnown) {
            matchesSearchPrice = searchPriceInclusive
                ? price <= searchPriceLimit          // "up to" / "maximum"
                : price <  searchPriceLimit;         // "under" / "below"
        }

        return matchesCategory && matchesOccasion && matchesSearch && matchesMaxPrice && matchesSearchPrice;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search" style="font-size: 2rem; opacity: 0.3; margin-bottom: 0.5rem; color: var(--accent-color);"></i>
                <p>No bouquets match your filters.</p>
            </div>`;
        return;
    }

    productGrid.innerHTML = filteredProducts.map((product, index) => {
        const isCustomizable = normalizeCategory(product).some(cat => ['perfume-bouquet', 'customized'].includes(cat));
        const hasNoPrice = product.price === undefined || product.price === null;
        const priceHTML = (isCustomizable || hasNoPrice) ? '' : `<div class="product-price">INR ${product.price.toLocaleString('en-IN')}</div>`;
        
        let actionBtn;
        if (isCustomizable) {
            actionBtn = `<button class="add-btn customize-wa-btn ripple" data-id="${product.id}" data-name="${product.name.replace(/"/g, '&quot;')}" onclick="openPerfumeWhatsApp('${product.name.replace(/'/g, "\\'")}', '${product.image}')"><i class="fa-brands fa-whatsapp"></i> Customize Bouquet</button>`;
        } else if (product.prebook) {
            actionBtn = `<button class="add-btn prebook-btn ripple" data-id="${product.id}" onclick="openPrebookWhatsApp('${product.name.replace(/'/g, "\\'")}', '${product.image}')"><i class="fas fa-calendar-check"></i> Prebook 1 week before</button>`;
        } else {
            actionBtn = `<button class="add-btn ripple" data-id="${product.id}" aria-label="Add ${product.name.replace(/\"/g, '&quot;')} to cart"><i class="fas fa-cart-plus"></i> Add to Cart</button>`;
        }

        return `
        <div class="product-card reveal" style="--card-index: ${index}">
            <img src="${product.image}" alt="${getProductSEOAlt(product)}" class="product-image gallery-image" loading="lazy" decoding="async">
            <div class="product-info">
                <div class="product-meta">
                    <h3 class="product-title">${product.name}</h3>
                </div>
                <p class="product-desc">${product.description}</p>
                ${priceHTML}
                ${actionBtn}
            </div>
        </div>`;
    }).join('');

    setupScrollAnimations();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        selectedProductForModal = product;
        modalQuantity = 1;          // Reset quantity for new modal
        selectedModalOptions = [];  // Reset options for new modal
        showProductModal(product);
    }
}

function showProductModal(product) {
    const modalProductImage = document.getElementById('modal-product-image');
    const modalProductName = document.getElementById('modal-product-name');
    const modalProductDescription = document.getElementById('modal-product-description');
    const modalProductPrice = document.getElementById('modal-product-price');
    const modalQtySelector = document.querySelector('.modal-qty-selector');
    const modalAddBtn = document.querySelector('.modal-add-btn');
    const modalOptionsContainer = document.getElementById('modal-options-container');

    const isCustomizable = normalizeCategory(product).some(cat => ['perfume-bouquet', 'customized'].includes(cat));

    modalProductImage.src = product.image;
    modalProductImage.alt = getProductSEOAlt(product);
    modalProductName.textContent = product.name;
    modalProductDescription.textContent = product.description;

    // Always clear options container first
    if (modalOptionsContainer) modalOptionsContainer.innerHTML = '';

    if (isCustomizable) {
        // Hide price and quantity selector for customizable bouquets
        modalProductPrice.style.display = 'none';
        if (modalQtySelector) modalQtySelector.style.display = 'none';
        // Swap button to WhatsApp customize
        if (modalAddBtn) {
            modalAddBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i> Customize Bouquet';
            modalAddBtn.className = 'modal-add-btn ripple customize-wa-modal-btn';
            modalAddBtn.onclick = () => { openPerfumeWhatsApp(product.name, product.image); closeProductModal(); };
        }
    } else if (product.prebook) {
        // Prebook product
        if (product.basePrice === undefined || product.basePrice === null) {
            modalProductPrice.style.display = 'none';
        } else {
            modalProductPrice.style.display = '';
            modalProductPrice.textContent = `INR ${product.basePrice.toLocaleString('en-IN')}`;
        }
        if (modalQtySelector) modalQtySelector.style.display = 'none';
        if (modalAddBtn) {
            modalAddBtn.innerHTML = '<i class="fas fa-calendar-check"></i> Prebook 1 week before';
            modalAddBtn.className = 'modal-add-btn ripple prebook-modal-btn';
            modalAddBtn.onclick = () => { openPrebookWhatsApp(product.name, product.image); closeProductModal(); };
        }
    } else {
        // Normal product — show price, qty, add-to-cart
        if (modalQtySelector) modalQtySelector.style.display = '';
        if (modalAddBtn) {
            modalAddBtn.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
            modalAddBtn.className = 'modal-add-btn ripple';
            modalAddBtn.onclick = confirmAddToCart;
        }

        // ── Render add-on options if the product has any ──
        if (product.options && product.options.length > 0 && modalOptionsContainer) {
            renderModalOptions(product, modalOptionsContainer);
        }

        // Set initial price display (recalculate considers selected options)
        recalculateModalTotal(product);
    }

    // Update quantity display
    const qtyDisplay = document.getElementById('modal-qty-value');
    if (qtyDisplay) qtyDisplay.textContent = modalQuantity;

    if (productModal && productModalOverlay) {
        productModal.classList.add('active');
        productModalOverlay.classList.add('active');
        // Pause Lenis so modal inner scroll works freely
        if (window._lenis) window._lenis.stop();
        document.body.style.overflow = 'hidden';
    }

    // Inject dynamic product schema
    injectSingleProductSchema(product);
}

/**
 * Renders checkboxes / radios for product add-on options inside the modal.
 */
function renderModalOptions(product, container) {
    // Group radio options by a 'group' key if present; for now all radios share one group
    const hasRadio = product.options.some(o => o.type === 'radio');

    const itemsHTML = product.options.map((opt, idx) => {
        const inputType = opt.type === 'radio' ? 'radio' : 'checkbox';
        const groupName = hasRadio ? `modal-radio-${product.id}` : '';
        const inputAttrs = inputType === 'radio'
            ? `name="${groupName}"`
            : '';
        const priceLabel = opt.price === 0
            ? '<span class="modal-option-price free">Free</span>'
            : `<span class="modal-option-price">+ INR ${opt.price.toLocaleString('en-IN')}</span>`;

        return `
        <label class="modal-option-item" id="modal-opt-label-${product.id}-${idx}">
            <input
                type="${inputType}"
                ${inputAttrs}
                id="modal-opt-${product.id}-${idx}"
                data-opt-index="${idx}"
                onchange="handleOptionChange(event, ${product.id})"
            >
            <div class="modal-option-info">
                <span class="modal-option-name">${opt.name}</span>
                ${priceLabel}
            </div>
        </label>`;
    }).join('');

    container.innerHTML = `
        <div class="modal-options-section">
           
          
        </div>
        <div class="modal-total-row" id="modal-total-row">
            <span class="modal-total-label">Total</span>
            <span class="modal-total-amount" id="modal-total-amount"></span>
        </div>`;
}

/**
 * Called whenever a checkbox/radio changes inside the modal.
 * Updates selectedModalOptions and refreshes the displayed total.
 */
function handleOptionChange(event, productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.options) return;

    const input = event.target;
    const idx = parseInt(input.dataset.optIndex, 10);
    const opt = product.options[idx];

    // Update the .selected class on the label for visual feedback
    const label = input.closest('.modal-option-item');
    if (label) label.classList.toggle('selected', input.checked);

    if (opt.type === 'radio') {
        // For radios: replace any existing radio-type selection
        selectedModalOptions = selectedModalOptions.filter(o => {
            const existing = product.options.find(po => po.name === o.name);
            return existing && existing.type !== 'radio';
        });
        if (input.checked) selectedModalOptions.push(opt);
    } else {
        // Checkbox: toggle
        if (input.checked) {
            if (!selectedModalOptions.find(o => o.name === opt.name)) {
                selectedModalOptions.push(opt);
            }
        } else {
            selectedModalOptions = selectedModalOptions.filter(o => o.name !== opt.name);
        }
    }

    recalculateModalTotal(product);
}

/**
 * Recomputes basePrice + selected add-ons and updates the price display in the modal.
 * If the product has the total-row element, it shows there; otherwise falls back to modal-product-price.
 */
function recalculateModalTotal(product) {
    const base = product.basePrice || product.price || 0;
    const addonsTotal = selectedModalOptions.reduce((sum, o) => sum + (o.price || 0), 0);
    const total = base + addonsTotal;

    const totalAmountEl = document.getElementById('modal-total-amount');
    const modalProductPrice = document.getElementById('modal-product-price');

    if (totalAmountEl) {
        // Show live total in the dedicated row
        totalAmountEl.textContent = `INR ${total.toLocaleString('en-IN')}`;
        if (modalProductPrice) modalProductPrice.textContent = `INR ${total.toLocaleString('en-IN')}`;
        // Bounce animation
        totalAmountEl.classList.remove('bump');
        void totalAmountEl.offsetWidth; // reflow
        totalAmountEl.classList.add('bump');
        setTimeout(() => totalAmountEl.classList.remove('bump'), 200);
        // Hide the separate price element (total row replaces it)
        if (modalProductPrice) modalProductPrice.style.display = 'none';
    } else {
        // Fallback: product has no options, just show base price
        if (modalProductPrice) {
            modalProductPrice.style.display = '';
            modalProductPrice.textContent = `INR ${total.toLocaleString('en-IN')}`;
        }
    }
}

function closeProductModal() {
    if (productModal && productModalOverlay) {
        productModal.classList.remove('active');
        productModalOverlay.classList.remove('active');
        // Resume Lenis page scroll
        if (window._lenis) window._lenis.start();
        document.body.style.overflow = '';
    }
    selectedProductForModal = null;
    modalQuantity = 1;

    // Clean up single product schema
    const existingSchema = document.getElementById('single-product-schema');
    if (existingSchema) {
        existingSchema.remove();
    }
}

function modalQtyMinus() {
    if (modalQuantity > 1) {
        modalQuantity--;
        const qtyDisplay = document.getElementById('modal-qty-value');
        if (qtyDisplay) qtyDisplay.textContent = modalQuantity;
    }
}

function modalQtyPlus() {
    if (modalQuantity < 99) {
        modalQuantity++;
        const qtyDisplay = document.getElementById('modal-qty-value');
        if (qtyDisplay) qtyDisplay.textContent = modalQuantity;
    }
}

// Add product to cart with quantity and selected options support.
// Dedup key = product.id + sorted option names (so same product with different options = separate cart lines).
function addProductToCart(product, quantity, options) {
    const optionNames = (options || []).map(o => o.name).sort().join('|');
    const existingIndex = cart.findIndex(item => {
        const existingNames = (item.selectedOptions || []).map(o => o.name).sort().join('|');
        return item.product.id === product.id && existingNames === optionNames;
    });

    const addonsTotal = (options || []).reduce((sum, o) => sum + (o.price || 0), 0);
    const effectivePrice = (product.basePrice || product.price || 0) + addonsTotal;

    if (existingIndex !== -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            product,
            quantity,
            selectedOptions: options || [],
            effectivePrice
        });
    }
    updateCartUI();

    // GA4 recommended ecommerce event.
    trackGAEvent('add_to_cart', {
        currency: 'INR',
        value: effectivePrice * quantity,
        items: [{
            item_id: String(product.id),
            item_name: product.name,
            price: effectivePrice,
            quantity: quantity
        }]
    });

    // Bump animation on cart count
    cartCountElement.classList.add('bump');
    setTimeout(() => cartCountElement.classList.remove('bump'), 400);
}

function confirmAddToCart() {
    if (selectedProductForModal) {
        addProductToCart(selectedProductForModal, modalQuantity, [...selectedModalOptions]);
        showToast(selectedProductForModal.name, selectedProductForModal.image);
        closeProductModal();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartQty(index, delta) {
    if (!cart[index]) return;
    cart[index].quantity += delta;

    // If quantity reaches 0, remove the item and do a full re-render
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
        updateCartUI();
        return;
    }

    // --- Targeted in-place update (no flicker) ---
    const cartItem = cartItemsContainer.querySelector(`.cart-item[data-index="${index}"]`);
    if (cartItem) {
        // Update only the quantity number
        const qtySpan = cartItem.querySelector('.qty-value');
        if (qtySpan) qtySpan.textContent = cart[index].quantity;

        // Update the item price (use effectivePrice which includes add-ons)
        const priceSpan = cartItem.querySelector('.item-price');
        if (priceSpan) priceSpan.textContent = `INR ${(cart[index].effectivePrice * cart[index].quantity).toLocaleString('en-IN')}`;
    }

    // Update cart count badge and total
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    const total = cart.reduce((sum, item) => sum + (item.effectivePrice * item.quantity), 0);
    cartTotalElement.textContent = `INR ${total.toLocaleString('en-IN')}`;
}

function updateCartUI() {
    // Update count — total number of items
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;

    // Update items list
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fas fa-basket-shopping"></i>
                <p>Your cart is empty</p>
            </div>`;
    } else {
        cartItemsContainer.innerHTML = cart.map((entry, index) => {
            // Build option tags HTML
            const optTagsHTML = (entry.selectedOptions && entry.selectedOptions.length > 0)
                ? `<div class="cart-item-options">${entry.selectedOptions.map(o =>
                    `<span class="cart-option-tag">${o.name} ${o.price > 0 ? '+INR ' + o.price.toLocaleString('en-IN') : ''}</span>`
                  ).join('')}</div>`
                : '';

            return `
            <div class="cart-item" data-index="${index}">
                <img src="${entry.product.image}" alt="${entry.product.name}">
                <div class="item-details">
                    <span class="item-title">${entry.product.name}</span>
                    ${optTagsHTML}
                    <span class="item-price">INR ${(entry.effectivePrice * entry.quantity).toLocaleString('en-IN')}</span>
                    <div class="cart-qty-controls">
                        <button class="qty-btn" onclick="updateCartQty(${index}, -1)" aria-label="Decrease quantity">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="qty-value">${entry.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQty(${index}, 1)" aria-label="Increase quantity">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="item-remove" onclick="removeFromCart(${index})">
                            <i class="fas fa-trash-alt"></i> Remove
                        </button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    // Update total (effectivePrice already includes add-ons)
    const total = cart.reduce((sum, item) => sum + (item.effectivePrice * item.quantity), 0);
    cartTotalElement.textContent = `INR ${total.toLocaleString('en-IN')}`;
}

function toggleCart(forceOpen = null) {
    if (forceOpen === true) {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
    } else if (forceOpen === false) {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    } else {
        cartSidebar.classList.toggle('active');
        cartOverlay.classList.toggle('active');
    }
}

function checkout() {
    const customMessage = messageInput ? messageInput.value.trim() : '';

    if (cart.length === 0 && !customMessage) {
        alert("Your cart is empty! Please add a bouquet or write a custom message.");
        return;
    }

    if (orderStatus) {
        orderStatus.classList.add('active', 'loading');
        orderStatus.classList.remove('success');
    }

    let message = "Hello The Secret Florist!\n\n";
    
    if (customMessage) {
        message += `*Custom Message/Request:* ${customMessage}\n\n`;
    }

    if (cart.length > 0) {
        message += "*Order Details:*\n";
        let total = 0;
        cart.forEach(entry => {
            const itemTotal = entry.effectivePrice * entry.quantity;
            total += itemTotal;
            const imageUrl = new URL(entry.product.image, window.location.href).href;
            message += `- ${entry.product.name} (x${entry.quantity}) - INR ${itemTotal.toLocaleString('en-IN')}\n`;
            // List selected add-ons if any
            if (entry.selectedOptions && entry.selectedOptions.length > 0) {
                entry.selectedOptions.forEach(o => {
                    message += `  • Add-on: ${o.name}${o.price > 0 ? ' (+INR ' + o.price.toLocaleString('en-IN') + ')' : ''}\n`;
                });
            }
            message += `  Preview: ${imageUrl}\n`;
        });

        message += `\n*Total Price: INR ${total.toLocaleString('en-IN')}*\n`;
    }

    message += "\nPlease confirm my order. Thank you!";

    const phoneNumber = "919994588076";
    const checkoutValue = cart.reduce((sum, entry) => sum + (entry.effectivePrice * entry.quantity), 0);
    const checkoutItems = cart.map(entry => ({
        item_id: String(entry.product.id),
        item_name: entry.product.name,
        price: entry.effectivePrice,
        quantity: entry.quantity
    }));

    trackGAEvent('begin_checkout', {
        currency: 'INR',
        value: checkoutValue,
        items: checkoutItems
    });
    trackGAEvent('whatsapp_click', {
        link_location: 'cart_checkout',
        item_count: cart.reduce((sum, entry) => sum + entry.quantity, 0),
        value: checkoutValue
    });

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    if (orderStatus) {
        orderStatus.classList.remove("loading");
        orderStatus.classList.add("active", "success");
        setTimeout(() => {
            orderStatus.classList.remove("active", "success");
        }, 2000);
    }

    // Call window.open synchronously to preserve user activation gesture and prevent browser popup blocking
    const win = window.open(whatsappUrl, '_blank');
    if (!win || win.closed || typeof win.closed === 'undefined') {
        // Fallback for browsers or in-app webviews that block new windows
        window.location.href = whatsappUrl;
    }
}

// ================== PERFUME BOUQUET WHATSAPP ==================
function openPerfumeWhatsApp(productName, productImage) {
    const phoneNumber = "919994588076";
    // If the image path is relative, construct the full absolute URL so it creates a preview on WhatsApp
    const imageUrl = new URL(productImage, window.location.href).href;
    const isPerfume = productName.toLowerCase().includes('perfume');
    const bouquetType = isPerfume ? 'customized perfume bouquet' : 'customized bouquet';
    const message = `Hey The Secret Florist! 🌸 I need a ${bouquetType} like the *"${productName}"* that I saw on your website.\n\nHere is the reference image: ${imageUrl}\n\nCould you please provide more details and pricing? Thank you!`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    trackGAEvent('whatsapp_click', {
        link_location: 'customize_bouquet',
        item_name: productName
    });
    const win = window.open(whatsappUrl, '_blank');
    if (!win || win.closed || typeof win.closed === 'undefined') {
        window.location.href = whatsappUrl;
    }
}

function openPrebookWhatsApp(productName, productImage) {
    const phoneNumber = "919994588076";
    const imageUrl = new URL(productImage, window.location.href).href;
    const message = `Hey The Secret Florist! 🌸 I'm interested in pre-booking the rare *"${productName}"* bouquet (1 week in advance).\n\nHere is the reference image: ${imageUrl}\n\nCould you please confirm the availability and process for this? Thank you!`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    trackGAEvent('whatsapp_click', {
        link_location: 'prebook_bouquet',
        item_name: productName
    });
    const win = window.open(whatsappUrl, '_blank');
    if (!win || win.closed || typeof win.closed === 'undefined') {
        window.location.href = whatsappUrl;
    }
}

if (cartOverlay) {
    cartOverlay.addEventListener('click', () => toggleCart(false));
}

// ================== FAST & RESPONSIVE BRAND SMOOTH SCROLLING ==================
// Implements 100% native compositor GPU scrolling (Apple, Zara, Nike, Shopify pattern):
// - 0ms input latency on wheel, trackpad, and touch.
// - Smooth, fast anchor gliding with sticky header offset compensation.
// - Zero sluggish virtual scroll inertia or dragging.

function setupBrandSmoothScroll() {
    // Safely cleanup any legacy virtual-scroll instances
    if (typeof window !== 'undefined' && window._lenis) {
        try { window._lenis.destroy(); } catch (e) {}
        window._lenis = null;
    }
    document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');

    // Smooth scroll for anchor navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();

            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Update URL hash without harsh jumping
            if (history.pushState) {
                history.pushState(null, null, targetId);
            }
        });
    });
}

setupBrandSmoothScroll();

// Ensure DOM is fully loaded before initializing
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ================== LOCAL SEO HELPER FUNCTIONS ==================

function getProductSEOAlt(product) {
    if (product.alt) return product.alt;
    
    const nameClean = product.name.replace(/^\d+\s*-\s*/, ''); // strip number prefix e.g. "001 - "
    const categories = normalizeCategory(product);
    
    if (categories.includes('jhumka-bouquet')) {
        return `${nameClean} - Jhumka bouquet order online Pondicherry`;
    } else if (categories.includes('chocolate-bouquet')) {
        return `${nameClean} - Chocolate bouquet delivery in Pondicherry`;
    } else if (categories.includes('money-bouquet')) {
        return `${nameClean} - Money bouquet order online Pondicherry`;
    } else if (categories.includes('birthday')) {
        return `${nameClean} - Birthday flower bouquet online Pondicherry`;
    } else if (categories.includes('wedding')) {
        return `${nameClean} - Wedding/Anniversary flowers delivery Pondicherry`;
    } else if (categories.includes('luxury')) {
        return `${nameClean} - Premium bouquet order Pondicherry`;
    } else if (nameClean.toLowerCase().includes('rose')) {
        return `${nameClean} - Red rose bouquet delivery in Pondicherry`;
    } else {
        return `${nameClean} - Bouquet order online Pondicherry`;
    }
}

function detectLandingPageFilter() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('birthday-bouquet-pondicherry')) {
        currentCategory = 'birthday';
        setActiveCategoryButton('birthday');
    } else if (path.includes('anniversary-flowers-pondicherry')) {
        currentCategory = 'wedding';
        setActiveCategoryButton('wedding');
    } else if (path.includes('rose-bouquet-pondicherry')) {
        currentCategory = 'all';
        searchTerm = 'rose';
        // Populate both inputs so UI is correct on any screen size
        if (searchInput) searchInput.value = 'rose';
        if (desktopSearchInput) desktopSearchInput.value = 'rose';
    } else if (path.includes('bouquet-delivery-pondicherry')) {
        currentCategory = 'all';
        setActiveCategoryButton('all');
    }
}

function setActiveCategoryButton(categoryName) {
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
        if (btn.dataset.category.toLowerCase().trim() === categoryName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function setupFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const icon = question.querySelector('i');
            
            // Toggle active class on item
            faqItem.classList.toggle('active');
            
            // Toggle aria-expanded
            const isExpanded = faqItem.classList.contains('active');
            question.setAttribute('aria-expanded', isExpanded);
            
            // Toggle icon & active height
            if (isExpanded) {
                icon.className = 'fas fa-minus';
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            } else {
                icon.className = 'fas fa-plus';
                faqAnswer.style.maxHeight = '0px';
            }
        });
    });
}

function injectProductSchema() {
    const existingSchema = document.getElementById('dynamic-product-schema');
    if (existingSchema) {
        existingSchema.remove();
    }
    
    const schemaData = {
        "@context": "https://schema.org",
        "@graph": products.map(product => {
            const categories = normalizeCategory(product);
            const isCustomizable = categories.some(cat => ['perfume-bouquet', 'customized'].includes(cat));
            const availability = product.prebook ? "https://schema.org/PreOrder" : "https://schema.org/InStock";
            const absoluteImageUrl = new URL(product.image, window.location.href).href;
            
            const productSchema = {
                "@type": "Product",
                "name": product.name,
                "image": absoluteImageUrl,
                "description": product.description || `Handcrafted bouquet by The Secret Florist in Pondicherry.`,
                "brand": {
                    "@type": "Brand",
                    "name": "The Secret Florist"
                }
            };

            const rawPrice = (typeof product.price === 'number' && product.price > 0)
                ? product.price
                : (typeof product.basePrice === 'number' && product.basePrice > 0 ? product.basePrice : null);

            if (rawPrice !== null) {
                productSchema.offers = {
                    "@type": "Offer",
                    "priceCurrency": "INR",
                    "price": rawPrice,
                    "availability": availability,
                    "url": window.location.href
                };
            }

            return productSchema;
        })
    };
    
    const script = document.createElement('script');
    script.id = 'dynamic-product-schema';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);
}

function injectSingleProductSchema(product) {
    const existingSchema = document.getElementById('single-product-schema');
    if (existingSchema) {
        existingSchema.remove();
    }
    
    const absoluteImageUrl = new URL(product.image, window.location.href).href;
    const availability = product.prebook ? "https://schema.org/PreOrder" : "https://schema.org/InStock";
    
    const schemaData = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": product.name,
        "image": absoluteImageUrl,
        "description": product.description || `Handcrafted bouquet by The Secret Florist in Pondicherry.`,
        "brand": {
            "@type": "Brand",
            "name": "The Secret Florist"
        }
    };

    const rawPrice = (typeof product.price === 'number' && product.price > 0)
        ? product.price
        : (typeof product.basePrice === 'number' && product.basePrice > 0 ? product.basePrice : null);

    if (rawPrice !== null) {
        schemaData.offers = {
            "@type": "Offer",
            "priceCurrency": "INR",
            "price": rawPrice,
            "availability": availability,
            "url": window.location.href
        };
    }
    
    const script = document.createElement('script');
    script.id = 'single-product-schema';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);
}

function setupCategoryPillsFlow() {
    const container = document.getElementById('category-filter');
    if (!container) return;

    function updateFlow() {
        const containerRect = container.getBoundingClientRect();
        const containerLeft = containerRect.left;
        const containerRight = containerRect.right;
        const pills = container.querySelectorAll('.category-btn');

        pills.forEach(pill => {
            const rect = pill.getBoundingClientRect();
            const pillWidth = rect.width;
            
            let ratio = 1;
            
            if (rect.right <= containerLeft) {
                ratio = 0;
            } else if (rect.left >= containerRight) {
                ratio = 0;
            } else if (rect.left < containerLeft) {
                const visibleWidth = rect.right - containerLeft;
                ratio = Math.max(0, Math.min(1, visibleWidth / pillWidth));
            } else if (rect.right > containerRight) {
                const visibleWidth = containerRight - rect.left;
                ratio = Math.max(0, Math.min(1, visibleWidth / pillWidth));
            }

            const opacity = 0.35 + 0.65 * ratio;
            const scale = 0.86 + 0.14 * ratio;
            
            pill.style.opacity = opacity;
            pill.style.transform = `scale(${scale})`;
            pill.style.transition = 'opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1), transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)';
        });
    }

    container.addEventListener('scroll', updateFlow);
    window.addEventListener('resize', updateFlow);
    
    updateFlow();
    
    setTimeout(updateFlow, 200);
    setTimeout(updateFlow, 800);
}

function setupMobileMenu() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburgerBtn && navLinks) {
        const closeMenu = () => {
            hamburgerBtn.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        };

        hamburgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburgerBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !hamburgerBtn.contains(e.target)) {
                closeMenu();
            }
        });
    }
}
