/* BLUSHIX store data. Edit prices, products and settings here. */
window.BLUSHIX = {
  config: {
    storeName: "BLUSHIX",
    freeShipAbove: 499,
    shippingFee: 49,
    codFee: 0,
    upiId: "khushi9457@ybl",
    upiName: "Singhal Enterprises",
    deliveryText: "Usually delivered in 4-7 business days",
    /* Payments are manual UPI (QR). Keep false. */
    demoPayments: false,
    coupons: {
      BLUSH10: { type: "percent", value: 10, label: "10% off" }
    }
  },

  categories: [
    { id: "skin", name: "Natural Skin Care" },
    { id: "hair", name: "Herbal Hair Care" },
    { id: "facewash", name: "Daily Face Wash" },
    { id: "combo", name: "Combo Packs" },
    { id: "home", name: "Home Hygiene" }
  ],

  products: [
    {
      id: "rose-multani-mitti", name: "Rose Multani Mitti", cat: "skin", img: "rose-multani-mitti.jpg", img2: "natural-skincare.jpg",
      badge: "Bestseller",
      tagline: "Pink clay blended with rose for a fresh, radiant look.",
      desc: "Pink clay blended with rose, traditionally used to cleanse, lift excess oil and leave skin looking fresh and naturally radiant. Mix with rose water for a simple weekly ritual.",
      benefits: ["Deep cleansing", "Oil control", "Natural glow"],
      use: ["Take one to two spoons of powder in a clean bowl.", "Mix with rose water, plain water or curd into a smooth paste.", "Apply evenly on face and neck, avoiding the eyes.", "Leave for a few minutes, then rinse with water.", "Do a small patch test first, as with any new product."],
      ingredients: "Rose Multani Mitti (pink clay with rose).",
      variants: [{ id: "100g", label: "100g", price: 149, mrp: 189 }, { id: "250g", label: "250g", price: 299, mrp: 379 }]
    },
    {
      id: "multani-mitti", name: "Multani Mitti", cat: "skin", img: "multani-mitti.jpg",
      tagline: "Classic fuller's earth for oil control and clean skin.",
      desc: "Classic Multani Mitti, a traditional clay used in Indian skincare to cleanse and help control excess oil. Simple, single-ingredient and easy to mix with rose water.",
      benefits: ["Oil control", "Deep cleansing", "Single ingredient"],
      use: ["Take a spoonful of powder in a bowl.", "Mix with rose water or plain water into a smooth paste.", "Apply on clean face and leave for a few minutes.", "Rinse with water and pat dry.", "Do a small patch test first."],
      ingredients: "Multani Mitti (fuller's earth).",
      variants: [{ id: "100g", label: "100g", price: 119, mrp: 149 }, { id: "250g", label: "250g", price: 249, mrp: 319 }]
    },
    {
      id: "neem-powder", name: "Neem Powder", cat: "skin", img: "neem-powder.jpg",
      tagline: "A time-honoured herb for clear-looking skin.",
      desc: "A time-honoured herb valued for keeping skin clear and feeling purified, used for generations in Indian skincare. Chemical free and easy to use as a face pack.",
      benefits: ["Purifying", "Clear-looking skin", "Chemical free"],
      use: ["Mix a spoonful of neem powder with rose water or curd.", "Apply a thin layer on face.", "Leave for a few minutes and rinse.", "Do a small patch test first."],
      ingredients: "Neem leaves powder.",
      variants: [{ id: "100g", label: "100g", price: 129, mrp: 159 }, { id: "250g", label: "250g", price: 249, mrp: 319 }]
    },
    {
      id: "amla-powder", name: "Amla Powder", cat: "hair", img: "amla-powder.jpg",
      tagline: "Vitamin C rich amla for strong roots and scalp care.",
      desc: "Rich in Vitamin C and loved in Indian hair rituals to nourish the scalp, strengthen roots and support healthy-looking hair.",
      benefits: ["Strengthens roots", "Scalp care", "Vitamin C rich"],
      use: ["Mix amla powder with water or curd into a smooth paste.", "Apply on scalp and hair lengths.", "Leave for a few minutes, then wash with water or a mild cleanser.", "Do a small patch test first."],
      ingredients: "Amla (Indian gooseberry) powder.",
      variants: [{ id: "100g", label: "100g", price: 139, mrp: 169 }, { id: "250g", label: "250g", price: 269, mrp: 339 }]
    },
    {
      id: "reetha-powder", name: "Reetha Powder", cat: "hair", img: "reetha-powder.jpg",
      tagline: "The gentle cleanser of nature for hair and scalp.",
      desc: "The gentle cleanser of nature. Reetha foams naturally and cleans hair and scalp without stripping away softness.",
      benefits: ["Natural cleanser", "Gentle foam", "Scalp friendly"],
      use: ["Mix reetha powder with warm water into a thin paste.", "Massage into wet hair and scalp.", "Rinse thoroughly with water.", "Keep away from eyes. Do a small patch test first."],
      ingredients: "Reetha (soapnut) powder.",
      variants: [{ id: "100g", label: "100g", price: 149, mrp: 179 }, { id: "250g", label: "250g", price: 299, mrp: 369 }]
    },
    {
      id: "shikakai-powder", name: "Shikakai Powder", cat: "hair", img: "shikakai-powder.jpg",
      tagline: "The \"fruit for hair\" for soft, manageable hair.",
      desc: "Known as the \"fruit for hair\", Shikakai cleanses mildly and leaves hair feeling soft, light and manageable.",
      benefits: ["Mild cleansing", "Soft hair", "Traditional care"],
      use: ["Mix shikakai powder with water into a smooth paste.", "Apply on scalp and hair, massage gently.", "Rinse well with water.", "Do a small patch test first."],
      ingredients: "Shikakai powder.",
      variants: [{ id: "100g", label: "100g", price: 149, mrp: 179 }, { id: "250g", label: "250g", price: 299, mrp: 369 }]
    },
    {
      id: "pureclear-face-wash", name: "PureClear Face Wash", cat: "facewash", img: "pureclear-face-wash.jpg", img2: "pureclear-real-front.jpg",
      tagline: "Niacinamide face wash for deep, everyday cleansing.",
      desc: "Everyday freshness with niacinamide. PureClear is made for deep cleansing so your face feels clean and fresh after every wash.",
      benefits: ["Deep cleansing", "With niacinamide", "Everyday use"],
      use: ["Wet your face with water.", "Take a small amount and massage gently in circles.", "Rinse well and pat dry.", "Use once or twice a day. Avoid contact with eyes."],
      ingredients: "Aqua, Glycerin, Propylene Glycol, Niacinamide, Myristic Acid, Lauric Acid, Palmitic Acid, Potassium Hydroxide, Phenoxyethanol, Sorbic Acid, Glyceryl Stearate, Mica, PEG-150, Parfum, Polyquaternium-7, Salicylic Acid, Tocopherol, Orange Beads.",
      variants: [{ id: "100ml", label: "100 ml", price: 199, mrp: 249 }]
    },
    {
      id: "glowshield-face-wash", name: "GlowShield Face Wash", cat: "facewash", img: "glowshield-face-wash.jpg", img2: "glowshield-real-front.jpg",
      tagline: "Niacinamide face wash for a brighter, fresher look.",
      desc: "Everyday freshness with niacinamide. GlowShield is made for a brighter looking, refreshed face every day.",
      benefits: ["Brighter look", "With niacinamide", "Everyday use"],
      use: ["Wet your face with water.", "Take a small amount and massage gently in circles.", "Rinse well and pat dry.", "Use once or twice a day. Avoid contact with eyes."],
      ingredients: "Aqua, Niacinamide, Allantoin, Glycerin, Propanediol, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Decyl Glucoside, Cocamidopropyl Betaine, Cocamide DEA, Disodium Laureth Sulfosuccinate, CI 16255, Polyquaternium-7, Fragrance, Panthenol, Kojic Acid, Aloe Barbadensis Leaf Juice, Carbomer.",
      variants: [{ id: "100ml", label: "100 ml", price: 229, mrp: 279 }]
    },
    {
      id: "combo-1", name: "Combo 1 (100g Natural Care Kit)", cat: "combo", img: "combo-offers.jpg",
      badge: "Save Rs 345",
      tagline: "Pink Multani, Neem, Amla, Reetha, Shikakai and Gulabjal.",
      desc: "A complete natural-care kit in 100g packs: Pink Multani, Neem, Amla, Reetha, Shikakai powders and Gulabjal. Total individual price Rs 844, combo price Rs 499.",
      benefits: ["6 products in one kit", "Skin and hair care", "Save Rs 345"],
      use: ["Mix any powder with Gulabjal, rose water or plain water into a paste.", "Use skin powders as a face pack and hair powders on scalp and hair.", "Do a small patch test first."],
      ingredients: "Pink Multani powder, Neem leaves powder, Amla powder, Reetha powder, Shikakai powder and Gulabjal (rose water).",
      variants: [{ id: "100g", label: "100g kit", price: 499, mrp: 844 }]
    },
    {
      id: "combo-2", name: "Combo 2 (250g Natural Care Kit)", cat: "combo", img: "combo-offers.jpg",
      badge: "Save Rs 495",
      tagline: "The same six products in bigger 250g packs.",
      desc: "The same complete kit in bigger 250g packs: Pink Multani, Neem, Amla, Reetha, Shikakai powders and Gulabjal. Total individual price Rs 1,494, combo price Rs 999.",
      benefits: ["6 products in one kit", "Larger 250g packs", "Save Rs 495"],
      use: ["Mix any powder with Gulabjal, rose water or plain water into a paste.", "Use skin powders as a face pack and hair powders on scalp and hair.", "Do a small patch test first."],
      ingredients: "Pink Multani powder, Neem leaves powder, Amla powder, Reetha powder, Shikakai powder and Gulabjal (rose water).",
      variants: [{ id: "250g", label: "250g kit", price: 999, mrp: 1494 }]
    },
    {
      id: "combo-multani", name: "Natural Skin Care Combo (Rose Multani Mitti + Multani Mitti)", cat: "combo", img: "combo-multani-pair.jpg",
      badge: "Save Rs 70",
      tagline: "Rose Multani Mitti and Multani Mitti together at a special price.",
      desc: "Buy 2 and save more. Get Rose Multani Mitti Powder and Multani Mitti Powder together for Rs 248. Original combined MRP Rs 318, you save Rs 70.",
      benefits: ["2 products in one combo", "Skin care", "Save Rs 70"],
      use: ["Mix a spoonful of powder with rose water, plain water or curd into a smooth paste.", "Apply evenly, leave for a few minutes, then rinse with water.", "Do a small patch test first, as with any new product."],
      ingredients: "Rose Multani Mitti (pink clay with rose) and Multani Mitti (fuller's earth).",
      variants: [{ id: "combo", label: "Combo of 2", price: 248, mrp: 318 }]
    },
    {
      id: "combo-neem-amla", name: "Herbal Skin & Hair Care Combo (Neem Powder + Amla Powder)", cat: "combo", img: "combo-neem-amla.jpg",
      badge: "Save Rs 80",
      tagline: "Neem Powder and Amla Powder together at a special price.",
      desc: "Buy 2 and save more. Get Neem Powder and Amla Powder together for Rs 248. Original combined MRP Rs 328, you save Rs 80.",
      benefits: ["2 products in one combo", "Skin and hair care", "Save Rs 80"],
      use: ["Mix a spoonful of powder with rose water, plain water or curd into a smooth paste.", "Apply evenly, leave for a few minutes, then rinse with water.", "Do a small patch test first, as with any new product."],
      ingredients: "Neem leaves powder and Amla (Indian gooseberry) powder.",
      variants: [{ id: "combo", label: "Combo of 2", price: 248, mrp: 328 }]
    },
    {
      id: "white-phenyl", name: "White Phenyl 4.5L", cat: "home", img: "white-phenyl.jpg",
      tagline: "Cleans, disinfects and freshens every floor surface.",
      desc: "White Phenyl that cleans, disinfects and freshens every floor surface, in a value 4.5 litre pack.",
      benefits: ["Cleans and disinfects", "Fresh fragrance", "4.5 litre value pack"],
      use: ["Add a small quantity of phenyl to a bucket of water.", "Mop the floor as usual.", "Keep out of reach of children. Not for consumption."],
      ingredients: "See pack for details.",
      variants: [{ id: "4.5l", label: "4.5 litre", price: 349, mrp: 429 }]
    },
    {
      id: "liquid-detergent", name: "Liquid Detergent 4.5L", cat: "home", img: "liquid-detergent.jpg",
      tagline: "Powerful cleaning for brighter clothes.",
      desc: "Liquid detergent that removes tough stains, leaves a long lasting fragrance and stays gentle on clothes and fabric, in a value 4.5 litre pack.",
      benefits: ["Removes tough stains", "Long lasting fragrance", "Gentle on clothes"],
      use: ["Add the recommended quantity of detergent to the wash.", "Wash as usual, by hand or in the machine.", "Rinse well. Keep out of reach of children. Not for consumption."],
      ingredients: "See pack for details.",
      variants: [{ id: "4.5l", label: "4.5 litre", price: 449, mrp: 549 }]
    },
    {
      id: "floor-cleaner", name: "Floor Cleaner 4.5L", cat: "home", img: "floor-cleaner.jpg",
      tagline: "Deep clean, shine and freshness for all floors.",
      desc: "Water soluble floor cleaner for deep cleaning, shine and freshness. Suitable for tiles, marble, granite, vinyl and wood floors, in a value 4.5 litre pack.",
      benefits: ["Deep clean and shine", "Suitable for all floors", "Water soluble"],
      use: ["Add a small quantity of floor cleaner to a bucket of water.", "Mop the floor as usual.", "Keep out of reach of children. Not for consumption."],
      ingredients: "See pack for details.",
      variants: [{ id: "4.5l", label: "4.5 litre", price: 399, mrp: 499 }]
    },
    {
      id: "dishwash-liquid", name: "Dishwash Liquid 4.5L (Lemon Fresh)", cat: "home", img: "dishwash-liquid.jpg", img2: "dishwash-5l-front.jpg", img3: "dishwash-5l-back.jpg",
      tagline: "Tough on grease, gentle on hands.",
      desc: "Lemon fresh anti-bacterial dishwash liquid powered by lemon extract. Tough on grease and gentle on hands, in a value 4.5 litre pack.",
      benefits: ["Tough on grease", "Gentle on hands", "Lemon fresh"],
      use: ["Take a little liquid on a sponge or scrubber.", "Scrub utensils and rinse well with water.", "Keep out of reach of children. Not for consumption."],
      ingredients: "See pack for details.",
      variants: [{ id: "4.5l", label: "4.5 litre", price: 349, mrp: 429 }]
    },
    {
      id: "car-wash-shampoo", name: "Hyper Foam Car Wash Shampoo 4.5L", cat: "home", img: "car-wash-shampoo.jpg", img2: "carwash-45-black.jpg", img3: "carwash-45-white.jpg",
      tagline: "pH-neutral, extreme foam, scratch-free gloss.",
      desc: "Professional grade hyper foam pH-neutral car wash shampoo for swirl-free shine. Wax and ceramic safe. Dilution 1:200. Works with foam cannon, bucket wash and pressure washer, in a 4.5 litre pack.",
      benefits: ["Extreme foam", "pH neutral", "Wax and ceramic safe"],
      use: ["Dilute 1:200 with water.", "Apply with a foam cannon, bucket wash or pressure washer.", "Wash gently and rinse thoroughly with water."],
      ingredients: "See pack for details.",
      variants: [{ id: "4.5l", label: "4.5 litre", price: 599, mrp: 749 }]
    },
    {
      id: "car-wash-shampoo-3l", name: "Hyper Foam Car Wash Shampoo 3L", cat: "home", img: "carwash-3l-black.jpg", img2: "carwash-3l-white.jpg",
      tagline: "pH-neutral, extreme foam, scratch-free gloss.",
      desc: "Professional grade hyper foam pH-neutral car wash shampoo for swirl-free shine. Paint safe, scratch-free wash. Dilution 1:200 (5 ml per litre), in a 3 litre pack.",
      benefits: ["Extreme foam", "pH neutral and paint safe", "Scratch-free wash"],
      use: ["Foam cannon: dilute 1:200 with water (5 ml per litre).", "Bucket wash: dilute 1:200 and wash with a soft microfiber mitt.", "Pressure washer: use 1:200 dilution for rich, thick foam.", "Avoid eye and skin contact. External use only."],
      ingredients: "See pack for details.",
      variants: [{ id: "3l", label: "3 litre", price: 449, mrp: 599 }]
    },
    {
      id: "dishwash-liquid-5l", name: "Dishwash Liquid 5L (Lemon Fresh)", cat: "home", img: "dishwash-5l-front.jpg", img2: "dishwash-5l-back.jpg",
      tagline: "Tough on grease, gentle on hands.",
      desc: "Powerful grease cutter with fresh lemon fragrance. pH balanced, biodegradable formula with no harsh chemicals. Cleans, shines and leaves dishes fresh, in a 5 litre pack.",
      benefits: ["Tough on grease", "Gentle on hands", "pH balanced"],
      use: ["Add a few drops of dishwash liquid to water.", "Wash the dishes with a sponge or cloth, then rinse thoroughly with clean water.", "Keep out of reach of children. Avoid contact with eyes. External use only."],
      ingredients: "Water, Linear Alkyl Benzene Sulfonate, Sodium Laureth Sulfate, Cocamide DEA, Cocamidopropyl Betaine, Glycerin, Sodium Chloride, Fragrance, Color, Preservative.",
      variants: [{ id: "5l", label: "5 litre", price: 399, mrp: 499 }]
    }
  ],

  /* Add real customer reviews here:
     { product: "neem-powder", name: "Customer name", rating: 5, title: "Short title", text: "Review text", date: "2026-12-01" } */
  reviews: []
};
