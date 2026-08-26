export const INITIAL_CATEGORIES = [
  {
    id: 'cat-potato',
    name: 'Potato Chips',
    slug: 'potato-chips',
    description: 'Thinly cut farm-fresh golden potatoes kettle cooked to crispy perfection.',
    image: '/images/cat_potato.jpg',
    itemCount: 8,
    featured: true,
    badge: 'Best Seller'
  },
  {
    id: 'cat-banana',
    name: 'Banana Chips',
    slug: 'banana-chips',
    description: 'Authentic Kerala style raw Nendran plantains fried in pure coconut oil with subtle salt and black pepper.',
    image: '/images/cat_banana.jpg',
    itemCount: 4,
    featured: true,
    badge: 'Authentic South'
  },
  {
    id: 'cat-masala',
    name: 'Masala Chips',
    slug: 'masala-chips',
    description: 'Infused with roasted hand-ground cumin, amchur, Kashmiri chilli, and black salt.',
    image: '/images/cat_masala.jpg',
    itemCount: 6,
    featured: true,
    badge: 'Desi Spice'
  },
  {
    id: 'cat-spicy',
    name: 'Spicy Chips',
    slug: 'spicy-chips',
    description: 'Smoked Ghost Pepper, African Birdseye Peri-Peri and fiery Jalapeño punches for true spice hunters.',
    image: '/images/cat_spicy.jpg',
    itemCount: 5,
    featured: true,
    badge: 'Hot & Zesty'
  },
  {
    id: 'cat-premium',
    name: 'Premium Gourmet',
    slug: 'premium',
    description: 'Italian White Truffle, Aged Parmesan, Himalayan Pink Salt and garden herbs for refined palates.',
    image: '/images/cat_truffle.jpg',
    itemCount: 4,
    featured: true,
    badge: 'Artisanal'
  },
  {
    id: 'cat-combos',
    name: 'Combo Packs',
    slug: 'combo-packs',
    description: 'Curated tasting flights, party mega-tins, and family weekend crunch assortments at up to 25% off.',
    image: '/images/cat_combo.jpg',
    itemCount: 4,
    featured: true,
    badge: 'Save Big'
  }
];

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-001',
    name: 'Artisanal Himalayan Pink Salt Potato Chips',
    slug: 'himalayan-pink-salt-potato-chips',
    category: 'Potato Chips',
    categorySlug: 'potato-chips',
    spiceLevel: 'Mild',
    flavorProfile: 'Classic & Savory',
    tagline: 'Pure, crisp, unadulterated crunch with organic rock salt.',
    description: 'Hand-selected whole Russet and Golden potatoes sliced thick and batch kettle-cooked in cold-pressed groundnut oil, lightly kissed with pure Himalayan pink mineral salt. Zero artificial preservatives, non-GMO, and guaranteed fresh in every bag.',
    images: [
      '/images/chips_hero_pack.jpg',
      '/images/cat_potato.jpg',
      'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 418,
    isBestSeller: true,
    isFeatured: true,
    stock: 145,
    sku: 'CC-HPS-01',
    variants: [
      { weight: '50g', price: 45, originalPrice: 55, discountPercent: 18 },
      { weight: '100g', price: 85, originalPrice: 100, discountPercent: 15 },
      { weight: '200g', price: 160, originalPrice: 199, discountPercent: 20 },
      { weight: '500g', price: 375, originalPrice: 475, discountPercent: 21 }
    ],
    ingredients: ['Fresh Potatoes', 'Cold-Pressed Groundnut Oil', 'Himalayan Pink Rock Salt', 'Natural Rosemary Extract'],
    nutrition: {
      servingSize: '30g',
      calories: '150 kcal',
      totalFat: '9g',
      saturatedFat: '1.2g',
      transFat: '0g',
      carbohydrates: '16g',
      protein: '2g',
      sodium: '140mg'
    },
    storage: 'Store in a cool, dry place away from direct sunlight. Reseal pouch with zip-lock after opening to maintain crunch.',
    status: 'Active'
  },
  {
    id: 'prod-002',
    name: 'Smoked African Peri-Peri Kettle Chips',
    slug: 'smoked-african-peri-peri-kettle-chips',
    category: 'Spicy Chips',
    categorySlug: 'spicy-chips',
    spiceLevel: 'Fiery',
    flavorProfile: 'Tangy & Spicy',
    tagline: 'Sun-dried Birdseye chillies, roasted garlic and tangy lime zest.',
    description: 'An exhilarating burst of African Birdseye chillies balanced with wood-smoked paprika, crushed garlic, and a hint of dehydrated citrus. Designed for snackers who crave bold heat with unmistakable gourmet depth.',
    images: [
      '/images/cat_spicy.jpg',
      'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 382,
    isBestSeller: true,
    isFeatured: true,
    stock: 92,
    sku: 'CC-PERI-02',
    variants: [
      { weight: '50g', price: 50, originalPrice: 60, discountPercent: 17 },
      { weight: '100g', price: 95, originalPrice: 115, discountPercent: 17 },
      { weight: '200g', price: 175, originalPrice: 220, discountPercent: 20 },
      { weight: '500g', price: 399, originalPrice: 510, discountPercent: 22 }
    ],
    ingredients: ['Selected Potatoes', 'Rice Bran Oil', 'African Peri-Peri Spice Blend', 'Smoked Paprika', 'Garlic Powder', 'Onion Powder', 'Citric Acid', 'Sea Salt'],
    nutrition: {
      servingSize: '30g',
      calories: '152 kcal',
      totalFat: '9.2g',
      saturatedFat: '1.4g',
      transFat: '0g',
      carbohydrates: '15.5g',
      protein: '2.1g',
      sodium: '180mg'
    },
    storage: 'Store in an airtight container once opened. Keep away from humid air.',
    status: 'Active'
  },
  {
    id: 'prod-003',
    name: 'Sour Cream & Spring Herb Kettle Chips',
    slug: 'sour-cream-spring-herb-kettle-chips',
    category: 'Potato Chips',
    categorySlug: 'potato-chips',
    spiceLevel: 'Mild',
    flavorProfile: 'Creamy & Zesty',
    tagline: 'Velvety cultured cream, sweet spring scallions and chives.',
    description: 'A luxurious take on the beloved comfort flavor. Real cultured dairy buttermilk and cultured cream powder folded gently with freeze-dried spring chives, parsley, and roasted shallots.',
    images: [
      'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=800&q=80',
      '/images/cat_potato.jpg',
      'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 512,
    isBestSeller: true,
    isFeatured: true,
    stock: 120,
    sku: 'CC-SCO-03',
    variants: [
      { weight: '50g', price: 48, originalPrice: 60, discountPercent: 20 },
      { weight: '100g', price: 90, originalPrice: 110, discountPercent: 18 },
      { weight: '200g', price: 170, originalPrice: 210, discountPercent: 19 },
      { weight: '500g', price: 390, originalPrice: 490, discountPercent: 20 }
    ],
    ingredients: ['Fresh Potatoes', 'Vegetable Oil', 'Cultured Sour Cream Solids', 'Dehydrated Spring Onion', 'Garlic', 'Chives', 'Lactic Acid', 'Natural Salt'],
    nutrition: {
      servingSize: '30g',
      calories: '154 kcal',
      totalFat: '9.5g',
      saturatedFat: '1.8g',
      transFat: '0g',
      carbohydrates: '15g',
      protein: '2.4g',
      sodium: '150mg'
    },
    storage: 'Store in cool ambient conditions. Keep pouch tightly sealed.',
    status: 'Active'
  },
  {
    id: 'prod-004',
    name: 'Traditional Kerala Salted Banana Chips',
    slug: 'traditional-kerala-salted-banana-chips',
    category: 'Banana Chips',
    categorySlug: 'banana-chips',
    spiceLevel: 'Mild',
    flavorProfile: 'Nutty & Crunchy',
    tagline: 'Hand-sliced Nendran plantains fried in 100% pure cold-pressed coconut oil.',
    description: 'Golden yellow slices of sun-ripened Kerala Nendran raw plantains prepared using a centuries-old artisanal recipe. Cooked in pure wood-pressed coconut oil and gently salted in turmeric brine.',
    images: [
      '/images/cat_banana.jpg',
      'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 5.0,
    reviewCount: 640,
    isBestSeller: true,
    isFeatured: true,
    stock: 180,
    sku: 'CC-BAN-04',
    variants: [
      { weight: '100g', price: 95, originalPrice: 120, discountPercent: 21 },
      { weight: '200g', price: 185, originalPrice: 230, discountPercent: 20 },
      { weight: '500g', price: 420, originalPrice: 530, discountPercent: 21 }
    ],
    ingredients: ['Raw Nendran Plantains', 'Cold-Pressed Kerala Coconut Oil', 'Pure Sea Salt', 'Turmeric Brine'],
    nutrition: {
      servingSize: '30g',
      calories: '145 kcal',
      totalFat: '8.5g',
      saturatedFat: '5.2g',
      transFat: '0g',
      carbohydrates: '17g',
      protein: '1.5g',
      sodium: '95mg'
    },
    storage: 'Keep in an airtight jar to preserve maximum crispiness.',
    status: 'Active'
  },
  {
    id: 'prod-005',
    name: 'Tellicherry Black Pepper Banana Crisps',
    slug: 'tellicherry-black-pepper-banana-crisps',
    category: 'Banana Chips',
    categorySlug: 'banana-chips',
    spiceLevel: 'Medium',
    flavorProfile: 'Aromatic & Peppery',
    tagline: 'Crushed GI-tagged Malabar black peppercorns on crunchy plantains.',
    description: 'Thin coin-cut plantains tossed immediately upon leaving the kettle with freshly ground Tellicherry bold peppercorns and black mineral salt. Robust, woody, aromatic heat with every bite.',
    images: [
      '/images/cat_banana.jpg',
      'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 228,
    isBestSeller: false,
    isFeatured: true,
    stock: 75,
    sku: 'CC-BAN-PEP-05',
    variants: [
      { weight: '100g', price: 105, originalPrice: 130, discountPercent: 19 },
      { weight: '200g', price: 199, originalPrice: 250, discountPercent: 20 },
      { weight: '500g', price: 460, originalPrice: 580, discountPercent: 21 }
    ],
    ingredients: ['Nendran Bananas', 'Pure Coconut Oil', 'Crushed Tellicherry Black Pepper', 'Kala Namak', 'Sea Salt'],
    nutrition: {
      servingSize: '30g',
      calories: '146 kcal',
      totalFat: '8.6g',
      saturatedFat: '5.1g',
      transFat: '0g',
      carbohydrates: '16.5g',
      protein: '1.6g',
      sodium: '110mg'
    },
    storage: 'Store away from moisture.',
    status: 'Active'
  },
  {
    id: 'prod-006',
    name: 'Old Delhi Street Chaat Masala Kettle Chips',
    slug: 'old-delhi-street-chaat-masala-kettle-chips',
    category: 'Masala Chips',
    categorySlug: 'masala-chips',
    spiceLevel: 'Medium',
    flavorProfile: 'Chatpata & Tangy',
    tagline: 'Sun-dried mango amchur, roasted jeera, mint and aromatic spices.',
    description: 'Capturing the legendary roadside chaat culture of Chandni Chowk. A master blend of 14 roasted spices including hing, amchur, cumin, black cardamom, and dry mint leaves.',
    images: [
      '/images/cat_masala.jpg',
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 310,
    isBestSeller: true,
    isFeatured: true,
    stock: 110,
    sku: 'CC-MAS-06',
    variants: [
      { weight: '50g', price: 48, originalPrice: 60, discountPercent: 20 },
      { weight: '100g', price: 88, originalPrice: 110, discountPercent: 20 },
      { weight: '200g', price: 168, originalPrice: 210, discountPercent: 20 },
      { weight: '500g', price: 380, originalPrice: 480, discountPercent: 21 }
    ],
    ingredients: ['Farm Potatoes', 'Cold-Pressed Groundnut Oil', 'Dry Mango Amchur Powder', 'Roasted Cumin', 'Black Salt', 'Mint Powder', 'Coriander', 'Ginger Powder'],
    nutrition: {
      servingSize: '30g',
      calories: '150 kcal',
      totalFat: '9g',
      saturatedFat: '1.3g',
      transFat: '0g',
      carbohydrates: '16g',
      protein: '2.1g',
      sodium: '195mg'
    },
    storage: 'Keep sealed in pouch.',
    status: 'Active'
  },
  {
    id: 'prod-007',
    name: 'Italian White Truffle & Sea Salt Gourmet Crisps',
    slug: 'italian-white-truffle-sea-salt-gourmet-crisps',
    category: 'Premium Gourmet',
    categorySlug: 'premium',
    spiceLevel: 'Mild',
    flavorProfile: 'Earthy & Umami',
    tagline: 'Infused with real Alba white truffle essence and coarse sea salt.',
    description: 'The pinnacle of luxury snacking. Extra-thick slow kettle cooked potato slices seasoned with authentic Italian white truffle extract and coarse Mediterranean sea salt. Rich, earthy, decadent umami.',
    images: [
      '/images/cat_truffle.jpg',
      'https://images.unsplash.com/photo-1621447504864-d8686e12698c?auto=format&fit=crop&w=800&q=80',
      '/images/chips_hero_pack.jpg'
    ],
    rating: 5.0,
    reviewCount: 189,
    isBestSeller: false,
    isFeatured: true,
    stock: 58,
    sku: 'CC-TRUF-07',
    variants: [
      { weight: '100g', price: 145, originalPrice: 180, discountPercent: 19 },
      { weight: '200g', price: 275, originalPrice: 340, discountPercent: 19 },
      { weight: '500g', price: 620, originalPrice: 780, discountPercent: 21 }
    ],
    ingredients: ['Selected Potatoes', 'High-Oleic Sunflower Oil', 'White Truffle Seasoning (Tuber Magnatum)', 'Maltodextrin', 'Coarse Sea Salt', 'Natural Aroma'],
    nutrition: {
      servingSize: '30g',
      calories: '158 kcal',
      totalFat: '9.8g',
      saturatedFat: '1.2g',
      transFat: '0g',
      carbohydrates: '15.2g',
      protein: '2.2g',
      sodium: '135mg'
    },
    storage: 'Seal immediately to preserve delicate truffle aromas.',
    status: 'Active'
  },
  {
    id: 'prod-008',
    name: 'Ghost Pepper & Smoked Paprika Inferno Chips',
    slug: 'ghost-pepper-smoked-paprika-inferno-chips',
    category: 'Spicy Chips',
    categorySlug: 'spicy-chips',
    spiceLevel: 'Extreme',
    flavorProfile: 'Intensely Spicy',
    tagline: 'Made with authentic Assam Bhut Jolokia chillies for brave souls.',
    description: 'Warning: Extreme heat! Crafted with genuine Assamese Ghost Chillies paired with sweet Spanish smoked paprika to deliver a slow-building, unforgettable wave of fiery warmth.',
    images: [
      '/images/cat_spicy.jpg',
      'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 164,
    isBestSeller: false,
    isFeatured: false,
    stock: 45,
    sku: 'CC-GHOST-08',
    variants: [
      { weight: '50g', price: 55, originalPrice: 70, discountPercent: 21 },
      { weight: '100g', price: 105, originalPrice: 130, discountPercent: 19 },
      { weight: '200g', price: 195, originalPrice: 245, discountPercent: 20 }
    ],
    ingredients: ['Fresh Potatoes', 'Groundnut Oil', 'Bhut Jolokia Powder (0.8%)', 'Smoked Paprika', 'Garlic Powder', 'Cane Sugar', 'Sea Salt'],
    nutrition: {
      servingSize: '30g',
      calories: '151 kcal',
      totalFat: '9.1g',
      saturatedFat: '1.3g',
      transFat: '0g',
      carbohydrates: '15.8g',
      protein: '2g',
      sodium: '165mg'
    },
    storage: 'Keep out of reach of very young children.',
    status: 'Active'
  },
  {
    id: 'prod-009',
    name: 'Artisan Gourmet Tasting Box (Pack of 5)',
    slug: 'artisan-gourmet-tasting-box',
    category: 'Combo Packs',
    categorySlug: 'combo-packs',
    spiceLevel: 'Medium',
    flavorProfile: 'Assorted Curated Flavors',
    tagline: 'Experience our 5 best-selling flavours in one luxury gift tin.',
    description: 'The ultimate tasting flight! Contains 100g packs of Pink Salt, Peri-Peri, Kerala Banana, Sour Cream & Herbs, and Truffle Crisps packed in our signature golden embossed gift box.',
    images: [
      '/images/cat_combo.jpg',
      '/images/chips_hero_pack.jpg',
      '/images/cat_potato.jpg'
    ],
    rating: 5.0,
    reviewCount: 295,
    isBestSeller: true,
    isFeatured: true,
    stock: 80,
    sku: 'CC-COMBO-09',
    variants: [
      { weight: '500g Total (5x100g)', price: 449, originalPrice: 565, discountPercent: 21 },
      { weight: '1000g Mega Tin (5x200g)', price: 849, originalPrice: 1100, discountPercent: 23 }
    ],
    ingredients: ['Assorted Kettle Chips, Gourmet Seasonings & Cold Pressed Oils'],
    nutrition: {
      servingSize: '30g',
      calories: '150 kcal',
      totalFat: '9g',
      saturatedFat: '1.4g',
      transFat: '0g',
      carbohydrates: '16g',
      protein: '2.1g',
      sodium: '150mg'
    },
    storage: 'Store in cool dry conditions.',
    status: 'Active'
  },
  {
    id: 'prod-010',
    name: 'Weekend Crunch Party Bundle (Pack of 8)',
    slug: 'weekend-crunch-party-bundle',
    category: 'Combo Packs',
    categorySlug: 'combo-packs',
    spiceLevel: 'Medium',
    flavorProfile: 'Party Assortment',
    tagline: '8 full-size 100g bags curated for movie nights & celebrations.',
    description: 'Never run out of crunch during game night or family gatherings! 8 delicious variety bags of our crunchiest kettle-cooked chips + free dipping seasoning shaker.',
    images: [
      '/images/cat_combo.jpg',
      '/images/cat_spicy.jpg',
      '/images/cat_banana.jpg'
    ],
    rating: 4.9,
    reviewCount: 174,
    isBestSeller: true,
    isFeatured: false,
    stock: 60,
    sku: 'CC-COMBO-10',
    variants: [
      { weight: '800g Total (8x100g)', price: 699, originalPrice: 920, discountPercent: 24 }
    ],
    ingredients: ['Assorted Gourmet Potatoes, Plantains & Authentic Spices'],
    nutrition: {
      servingSize: '30g',
      calories: '150 kcal',
      totalFat: '9g',
      saturatedFat: '1.4g',
      transFat: '0g',
      carbohydrates: '16g',
      protein: '2g',
      sodium: '150mg'
    },
    storage: 'Store in pantry.',
    status: 'Active'
  }
];

export const INITIAL_COUPONS = [
  {
    id: 'coup-1',
    code: 'WELCOME10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 299,
    description: '10% OFF on your first order above ₹299',
    expiresAt: '2026-12-31',
    usageLimit: 1000,
    usedCount: 142,
    active: true
  },
  {
    id: 'coup-2',
    code: 'CRUNCH20',
    discountType: 'percentage',
    discountValue: 20,
    minOrderAmount: 799,
    description: 'Flat 20% OFF on party orders above ₹799',
    expiresAt: '2026-12-31',
    usageLimit: 500,
    usedCount: 88,
    active: true
  },
  {
    id: 'coup-3',
    code: 'FREESHIP',
    discountType: 'fixed',
    discountValue: 50,
    minOrderAmount: 399,
    description: 'Free Express Delivery on orders above ₹399',
    expiresAt: '2026-12-31',
    usageLimit: 800,
    usedCount: 215,
    active: true
  }
];

export const INITIAL_REVIEWS = [
  {
    id: 'rev-01',
    productId: 'prod-001',
    productName: 'Artisanal Himalayan Pink Salt Potato Chips',
    author: 'Ananya Sharma',
    location: 'Mumbai',
    rating: 5,
    date: '2026-08-15',
    title: 'The cleanest, crunchiest chips in India!',
    comment: 'You can immediately taste the difference in oil quality. No greasy film on the palate, perfectly salted, and super crunchy.',
    verified: true,
    helpfulVotes: 34,
    status: 'Approved',
    featured: true
  },
  {
    id: 'rev-02',
    productId: 'prod-002',
    productName: 'Smoked African Peri-Peri Kettle Chips',
    author: 'Vikram Menon',
    location: 'Bengaluru',
    rating: 5,
    date: '2026-08-18',
    title: 'Flavour explosion without artificial aftertaste',
    comment: 'The peri-peri has actual tangy citrus notes and smoky depth. Pairs heavenly with chilled beverages.',
    verified: true,
    helpfulVotes: 26,
    status: 'Approved',
    featured: true
  },
  {
    id: 'rev-03',
    productId: 'prod-004',
    productName: 'Traditional Kerala Salted Banana Chips',
    author: 'Priya Nambiar',
    location: 'Kochi',
    rating: 5,
    date: '2026-08-20',
    title: 'Pure nostalgia & genuine coconut oil aroma',
    comment: 'Reminds me of hot banana chips straight from traditional Kozhikode bakeries. Super thin and crispy!',
    verified: true,
    helpfulVotes: 49,
    status: 'Approved',
    featured: true
  },
  {
    id: 'rev-04',
    productId: 'prod-007',
    productName: 'Italian White Truffle & Sea Salt Gourmet Crisps',
    author: 'Rohan Kapoor',
    location: 'Delhi NCR',
    rating: 5,
    date: '2026-08-21',
    title: 'Restaurant grade truffle luxury at home',
    comment: 'These are hands down the best gourmet chips on the market. Fragrant truffle notes that linger beautifully.',
    verified: true,
    helpfulVotes: 18,
    status: 'Approved',
    featured: true
  }
];

export const INITIAL_ORDERS = [
  {
    id: 'ORD-89421',
    date: '2026-08-24T10:15:00Z',
    customer: {
      name: 'Aditya Verma',
      email: 'aditya.verma@example.com',
      phone: '+91 98765 43210',
      address: 'Flat 402, Green Palms, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038'
    },
    items: [
      { id: 'prod-001', name: 'Artisanal Himalayan Pink Salt', weight: '200g', price: 160, quantity: 2, image: '/images/chips_hero_pack.jpg' },
      { id: 'prod-002', name: 'Smoked African Peri-Peri', weight: '100g', price: 95, quantity: 1, image: '/images/cat_spicy.jpg' }
    ],
    subtotal: 415,
    discount: 41.5,
    shippingFee: 0,
    total: 373.5,
    couponCode: 'WELCOME10',
    paymentMethod: 'UPI (GPay / PhonePe)',
    paymentStatus: 'Paid',
    status: 'Shipped',
    estimatedDelivery: '2026-08-27',
    trackingSteps: [
      { step: 'Confirmed', time: 'Aug 24, 10:15 AM', completed: true },
      { step: 'Processing', time: 'Aug 24, 11:30 AM', completed: true },
      { step: 'Packed in Nitro Lock', time: 'Aug 24, 03:00 PM', completed: true },
      { step: 'Shipped via Express', time: 'Aug 24, 06:45 PM', completed: true },
      { step: 'Out for Delivery', time: 'Pending', completed: false },
      { step: 'Delivered', time: 'Pending', completed: false }
    ]
  },
  {
    id: 'ORD-89390',
    date: '2026-08-23T14:40:00Z',
    customer: {
      name: 'Sneha Roy',
      email: 'sneha.roy@example.com',
      phone: '+91 99887 76655',
      address: '12-B, Silver Crest, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050'
    },
    items: [
      { id: 'prod-009', name: 'Artisan Gourmet Tasting Box (Pack of 5)', weight: '500g Total (5x100g)', price: 449, quantity: 1, image: '/images/cat_combo.jpg' }
    ],
    subtotal: 449,
    discount: 0,
    shippingFee: 0,
    total: 449,
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    status: 'Delivered',
    estimatedDelivery: '2026-08-25',
    trackingSteps: [
      { step: 'Confirmed', time: 'Aug 23, 02:40 PM', completed: true },
      { step: 'Processing', time: 'Aug 23, 03:20 PM', completed: true },
      { step: 'Packed in Nitro Lock', time: 'Aug 23, 05:00 PM', completed: true },
      { step: 'Shipped via Express', time: 'Aug 24, 08:30 AM', completed: true },
      { step: 'Out for Delivery', time: 'Aug 25, 09:15 AM', completed: true },
      { step: 'Delivered', time: 'Aug 25, 11:20 AM', completed: true }
    ]
  }
];

export const INITIAL_BANNERS = {
  announcementText: '⚡ FREE EXPRESS DELIVERY ON ORDERS ABOVE ₹399 | USE CODE "WELCOME10" FOR 10% OFF',
  heroHeading: 'CRUNCH INTO HAPPINESS',
  heroSubheading: 'Kettle cooked in small batches with cold-pressed oils & single-origin spices. Pure crunch, zero shortcuts.',
  heroImage: '/images/chips_hero_pack.jpg',
  promoBannerTitle: 'BUY 2 GET 1 FREE COMBO WEEKEND',
  promoBannerSubtitle: 'Mix & match any 3 gourmet 200g bags. Discount applied automatically at checkout.',
  promoBannerTag: 'Limited Batch Drop'
};

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Single-Origin Sourcing',
    desc: 'Contract-grown high-solid Russet potatoes & GI-tagged Kerala Nendran plantains harvested fresh each morning.',
    icon: 'Leaf',
    image: '/images/process_step1.jpg'
  },
  {
    step: '02',
    title: 'Cold Wash & Precision Cut',
    desc: 'Washed in triple-filtered mountain water, sliced into uniform crinkle and flat cuts without removing the nutrient-rich skins.',
    icon: 'Sparkles',
    image: '/images/process_step2.jpg'
  },
  {
    step: '03',
    title: 'Batch Kettle Cooked',
    desc: 'Cooked in small artisanal kettles using pure cold-pressed groundnut and coconut oils at precise controlled temperatures.',
    icon: 'Flame',
    image: '/images/process_step3.jpg'
  },
  {
    step: '04',
    title: 'Micro-Mist Seasoning',
    desc: 'Tumbled warm in hand-pounded whole spice mixes and sun-dried herb mists for uniform flavor adhesion.',
    icon: 'Wind',
    image: '/images/process_step4.jpg'
  },
  {
    step: '05',
    title: 'Acoustic Crunch Check',
    desc: 'Every batch passes through optical scanners and acoustic fracture testing for the signature 120-decibel crispness.',
    icon: 'CheckCircle2',
    image: '/images/process_step5.jpg'
  },
  {
    step: '06',
    title: 'Nitrogen-Sealed Freshness',
    desc: 'Sealed inside multi-barrier foil pouches with pure food-grade nitrogen to lock in 100% farm crispness for 9 months.',
    icon: 'PackageCheck',
    image: '/images/process_step6.jpg'
  }
];

export const SOCIAL_MOMENTS = [
  { id: 1, image: '/images/cat_potato.jpg', user: '@crunchy_foodie', caption: 'Movie night elevated with @crispcraft Himalayan Salt crisps! 🍿' },
  { id: 2, image: '/images/cat_spicy.jpg', user: '@thesnackqueen', caption: 'That Peri Peri fiery crunch is unreal ✨ #PureCrunch' },
  { id: 3, image: '/images/cat_banana.jpg', user: '@keralasnacker', caption: 'Authentic cold-pressed coconut oil aroma on these banana crisps 🍌' },
  { id: 4, image: '/images/cat_truffle.jpg', user: '@gourmet_diaries', caption: 'White Truffle chips + craft dip = Saturday perfection 🍷' }
];
