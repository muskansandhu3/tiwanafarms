/* ==========================================================================
   TIWANA FARMS — PRODUCT CATALOG (shared by the browser and server.js)
   price  = online price (CAD)
   store  = in-store price at the farm market, 3316 168 St, Surrey
   was    = regular price when an item is on promotion
   ========================================================================== */
(function (root) {
  const P = '/assets/images/products/';
  const A = '/assets/images/';

  const CATEGORIES = [
    { id: 'vegetables', name: 'Fresh Vegetables', icon: '🥕' },
    { id: 'greens', name: 'Saag, Greens & Herbs', icon: '🌿' },
    { id: 'dairy', name: 'Milk & Dairy', icon: '🥛' },
    { id: 'eggs', name: 'Farm Eggs', icon: '🥚' },
    { id: 'meat', name: 'Meat & Poultry', icon: '🍗' },
    { id: 'specials', name: 'Farm Specials', icon: '⭐' }
  ];

  // [id, name, local name, category, unit, online, in-store, was, image, badge, origin]
  const RAW = [
    // ---------- VEGETABLES ----------
    ['tomato-vine', 'Tomatoes on the Vine', 'Tamatar', 'vegetables', 'per lb', 3.49, 2.99, 3.99, P + 'tomatoes-vine.jpg', 'Sale', 'Grown in Surrey, BC'],
    ['tomato-cherry', 'Cherry Tomatoes', 'Chhote Tamatar', 'vegetables', '1 pint', 4.49, 3.99, null, P + 'tomatoes-cherry.jpg', null, 'Fraser Valley, BC'],
    ['tomato-roma', 'Roma Tomatoes', 'Tamatar', 'vegetables', 'per lb', 2.49, 1.99, null, P + 'tomatoes-roma.jpg', null, 'Fraser Valley, BC'],
    ['onion-red', 'Red Onions', 'Pyaaz', 'vegetables', '3 lb bag', 3.99, 3.49, null, P + 'red-onion.jpg', 'Bestseller', 'BC Grown'],
    ['potato', 'Yukon Gold Potatoes', 'Aloo', 'vegetables', '5 lb bag', 5.99, 4.99, 6.99, P + 'potato.jpg', 'Sale', 'Grown in Surrey, BC'],
    ['garlic', 'Russian Garlic', 'Lehsun', 'vegetables', 'per lb', 14.99, 14.99, null, P + 'garlic.jpg', null, 'BC Grown'],
    ['ginger', 'Fresh Ginger Root', 'Adrak', 'vegetables', 'per lb', 4.99, 4.49, null, P + 'ginger.jpg', null, 'Imported'],
    ['green-chilli', 'Green Chillies', 'Hari Mirch', 'vegetables', 'per lb', 3.99, 3.99, null, P + 'green-chilli.jpg', 'Bestseller', 'Tiwana Greenhouse'],
    ['cauliflower', 'Cauliflower', 'Gobhi', 'vegetables', 'each', 3.99, 3.49, 4.49, P + 'cauliflower.jpg', 'Sale', 'Grown in Surrey, BC'],
    ['cabbage', 'Green Cabbage', 'Band Gobhi', 'vegetables', 'each', 2.99, 2.49, null, P + 'cabbage.jpg', null, 'Grown in Surrey, BC'],
    ['okra', 'Okra', 'Bhindi', 'vegetables', 'per lb', 4.49, 3.99, null, P + 'okra.jpg', 'Bestseller', 'Tiwana Greenhouse'],
    ['eggplant', 'Indian Eggplant', 'Baingan', 'vegetables', 'per lb', 2.99, 2.49, null, P + 'eggplant.jpg', null, 'Fraser Valley, BC'],
    ['lauki', 'Bottle Gourd', 'Lauki / Ghiya', 'vegetables', 'per lb', 2.49, 1.99, null, P + 'lauki.jpg', null, 'Tiwana Greenhouse'],
    ['karela', 'Bitter Gourd', 'Karela', 'vegetables', 'per lb', 3.99, 3.49, null, P + 'karela.jpg', null, 'Tiwana Greenhouse'],
    ['carrots', 'Bunched Carrots', 'Gajar', 'vegetables', 'bunch', 2.99, 2.49, null, P + 'carrots.jpg', null, 'Grown in Surrey, BC'],
    ['radish', 'Red Radish', 'Laal Mooli', 'vegetables', 'bunch', 1.99, 1.79, null, P + 'radish.jpg', null, 'Grown in Surrey, BC'],
    ['mooli', 'White Radish', 'Mooli', 'vegetables', 'per lb', 1.99, 1.49, null, P + 'mooli.jpg', 'New Harvest', 'Grown in Surrey, BC'],
    ['beets', 'Beets with Greens', 'Chukandar', 'vegetables', 'bunch', 3.49, 2.99, null, P + 'beets.jpg', null, 'Fraser Valley, BC'],
    ['turnip', 'Purple Top Turnips', 'Shalgam', 'vegetables', 'per lb', 1.99, 1.69, null, P + 'turnip.jpg', null, 'Grown in Surrey, BC'],
    ['cucumber', 'English Cucumbers', 'Kheera', 'vegetables', 'each', 2.49, 2.49, null, P + 'cucumber.jpg', null, 'BC Greenhouse'],
    ['zucchini', 'Zucchini', 'Tori', 'vegetables', 'per lb', 2.99, 2.49, null, P + 'zucchini.jpg', null, 'Fraser Valley, BC'],
    ['bell-peppers', 'Bell Peppers Mix', 'Shimla Mirch', 'vegetables', '3 pack', 4.99, 4.49, 5.99, P + 'bell-peppers.jpg', 'Sale', 'BC Greenhouse'],
    ['jalapeno', 'Jalapeño Peppers', 'Mirch', 'vegetables', '250 g', 1.99, 1.79, null, P + 'jalapeno.jpg', null, 'BC Greenhouse'],
    ['green-beans', 'Green Beans', 'Phaliyan', 'vegetables', 'per lb', 3.49, 2.99, null, P + 'green-beans.jpg', null, 'Fraser Valley, BC'],
    ['peas', 'Fresh Green Peas', 'Matar', 'vegetables', 'per lb', 3.99, 3.49, null, P + 'peas.jpg', 'Bestseller', 'Fraser Valley, BC'],
    ['snap-peas', 'Sugar Snap Peas', 'Matar Phali', 'vegetables', '250 g', 3.49, 2.99, null, P + 'snap-peas.jpg', null, 'Fraser Valley, BC'],
    ['corn', 'Sweet Corn', 'Makki / Chhalli', 'vegetables', '4 ears', 3.99, 3.49, null, P + 'corn.jpg', null, 'Grown in Surrey, BC'],
    ['broccoli', 'Broccoli Crowns', 'Hari Gobhi', 'vegetables', 'per lb', 2.99, 2.49, null, P + 'broccoli.jpg', null, 'Fraser Valley, BC'],
    ['brussels', 'Brussels Sprouts', '', 'vegetables', 'per lb', 3.99, 3.49, null, P + 'brussels.jpg', null, 'Fraser Valley, BC'],
    ['sweet-potato', 'Sweet Potatoes', 'Shakarkandi', 'vegetables', 'per lb', 1.99, 1.69, null, P + 'sweet-potato.jpg', null, 'BC Grown'],
    ['squash', 'Winter Squash Mix', 'Kaddu', 'vegetables', 'each', 3.99, 3.49, null, P + 'squash.jpg', 'Seasonal', 'Grown in Surrey, BC'],
    ['pumpkin', 'Pie Pumpkin', 'Sitaphal', 'vegetables', 'each', 4.99, 3.99, null, P + 'pumpkin.jpg', 'Seasonal', 'Grown in Surrey, BC'],
    ['mushrooms', 'Brown Cremini Mushrooms', 'Khumb', 'vegetables', '227 g', 3.49, 2.99, null, P + 'mushrooms.jpg', null, 'Fraser Valley, BC'],
    ['celery', 'Celery Hearts', '', 'vegetables', 'bunch', 2.99, 2.49, null, P + 'celery.jpg', null, 'BC Grown'],
    ['leeks', 'Leeks', '', 'vegetables', 'bunch', 3.49, 2.99, null, P + 'leeks.jpg', null, 'Fraser Valley, BC'],
    ['parsnip', 'Parsnips', '', 'vegetables', 'per lb', 2.49, 1.99, null, P + 'parsnip.jpg', null, 'BC Grown'],
    ['asparagus', 'Asparagus', '', 'vegetables', '1 lb bunch', 5.99, 5.49, null, P + 'asparagus.jpg', null, 'BC Grown'],
    ['lemons', 'Lemons', 'Nimbu', 'vegetables', '5 pack', 2.99, 2.49, null, P + 'lemons.jpg', null, 'Imported'],

    // ---------- SAAG, GREENS & HERBS ----------
    ['sarson', 'Mustard Greens', 'Sarson', 'greens', 'bunch', 2.99, 2.49, 3.49, P + 'sarson.jpg', 'Saag Season', 'Grown in Surrey, BC'],
    ['palak', 'Spinach', 'Palak', 'greens', 'bunch', 2.49, 1.99, 2.99, P + 'spinach.jpg', 'Saag Season', 'Grown in Surrey, BC'],
    ['methi', 'Fresh Fenugreek', 'Methi', 'greens', 'bunch', 1.99, 1.49, 2.49, P + 'methi.jpg', 'Saag Season', 'Tiwana Greenhouse'],
    ['coriander', 'Fresh Coriander', 'Dhaniya', 'greens', 'bunch', 0.99, 0.79, null, P + 'coriander.jpg', 'Bestseller', 'Tiwana Greenhouse'],
    ['mint', 'Fresh Mint', 'Pudina', 'greens', 'bunch', 1.49, 1.29, null, P + 'mint.jpg', null, 'Tiwana Greenhouse'],
    ['dill', 'Fresh Dill', 'Soya', 'greens', 'bunch', 1.49, 1.29, null, P + 'dill.jpg', null, 'Tiwana Greenhouse'],
    ['curry-leaves', 'Curry Leaves', 'Kadi Patta', 'greens', '50 g', 1.99, 1.79, null, P + 'curry-leaves.jpg', null, 'Tiwana Greenhouse'],
    ['basil', 'Sweet Basil', 'Tulsi', 'greens', 'bunch', 2.49, 1.99, null, P + 'basil.jpg', null, 'Tiwana Greenhouse'],
    ['green-onion', 'Green Onions', 'Hara Pyaaz', 'greens', '2 bunches', 1.49, 1.29, null, P + 'green-onion.jpg', null, 'Grown in Surrey, BC'],
    ['kale', 'Curly Kale', '', 'greens', 'bunch', 2.99, 2.49, null, P + 'kale.jpg', null, 'Grown in Surrey, BC'],
    ['chard', 'Rainbow Swiss Chard', '', 'greens', 'bunch', 2.99, 2.49, null, P + 'chard.jpg', null, 'Grown in Surrey, BC'],
    ['romaine', 'Romaine Lettuce', 'Salad Patta', 'greens', 'head', 2.49, 1.99, null, P + 'romaine.jpg', null, 'BC Grown'],
    ['bok-choy', 'Baby Bok Choy', '', 'greens', 'per lb', 2.99, 2.49, null, P + 'bok-choy.jpg', null, 'Fraser Valley, BC'],
    ['saag-ready', 'Ready-to-Cook Sarson da Saag', 'Saag Mix', 'greens', '1 kg tray', 8.99, 7.99, 10.99, A + 'user_saag.jpg', 'House Special', 'Tiwana Farms Kitchen'],

    // ---------- MILK & DAIRY ----------
    ['milk-whole', 'Whole Milk 3.25%', 'Doodh', 'dairy', '4 L', 6.79, 6.49, null, P + 'milk-whole.jpg', 'Bestseller', 'BC Dairy Farms'],
    ['milk-2', 'Partly Skimmed Milk 2%', 'Doodh', 'dairy', '4 L', 6.59, 6.29, null, P + 'milk-2.jpg', null, 'BC Dairy Farms'],
    ['milk-skim', 'Skim Milk 0%', 'Doodh', 'dairy', '4 L', 6.29, 5.99, null, P + 'milk-skim.jpg', null, 'BC Dairy Farms'],
    ['milk-a2', 'Non-Homogenized Farm Milk', 'Desi Doodh', 'dairy', '1.5 L glass bottle', 5.99, 5.49, null, P + 'milk-a2.jpg', 'Premium', 'Fraser Valley Creamery'],
    ['dahi', 'Homestyle Plain Yogurt', 'Dahi', 'dairy', '1.5 kg', 6.99, 6.49, 7.99, P + 'dahi.jpg', 'Sale', 'Tiwana Farms Kitchen'],
    ['paneer', 'Fresh Malai Paneer', 'Paneer', 'dairy', '400 g', 7.99, 7.49, null, P + 'paneer.jpg', 'Made Fresh Daily', 'Tiwana Farms Kitchen'],
    ['butter', 'White Butter', 'Makhan', 'dairy', '454 g', 6.99, 6.49, null, P + 'butter.jpg', null, 'Tiwana Farms Kitchen'],
    ['ghee', 'Pure Desi Ghee', 'Ghee', 'dairy', '800 g jar', 16.99, 15.99, 18.99, P + 'ghee.jpg', 'Sale', 'Tiwana Farms Kitchen'],
    ['lassi', 'Sweet Punjabi Lassi', 'Lassi', 'dairy', '1 L', 4.99, 4.49, null, P + 'lassi.jpg', null, 'Tiwana Farms Kitchen'],
    ['chaas', 'Salted Buttermilk', 'Chaas / Lassi Namkeen', 'dairy', '1 L', 3.99, 3.49, null, P + 'chaas.jpg', null, 'Tiwana Farms Kitchen'],
    ['cream', 'Whipping Cream 33%', 'Malai', 'dairy', '1 L', 6.49, 5.99, null, P + 'cream.jpg', null, 'BC Dairy Farms'],
    ['cheddar', 'Aged White Cheddar', 'Cheese', 'dairy', '400 g', 8.99, 8.49, null, P + 'cheddar.jpg', null, 'BC Dairy Farms'],
    ['cheese-sliced', 'Mild Cheese Slices', 'Cheese', 'dairy', '24 slices', 5.99, 5.49, null, P + 'cheese-sliced.jpg', null, 'BC Dairy Farms'],

    // ---------- EGGS ----------
    ['eggs-brown', 'Pasture-Raised Brown Eggs', 'Desi Ande', 'eggs', '1 dozen', 7.49, 6.99, null, A + 'user_eggs.jpg', 'Gathered Daily', 'Tiwana Farms Pasture'],
    ['eggs-brown-30', 'Brown Eggs Flat', 'Ande', 'eggs', '30 eggs', 15.99, 14.49, 17.99, A + 'farm_eggs_1775873393312.png', 'Sale', 'Tiwana Farms Pasture'],
    ['eggs-white', 'Large White Eggs', 'Ande', 'eggs', '1 dozen', 4.99, 4.49, null, P + 'eggs-white.jpg', null, 'BC Egg Farms'],
    ['eggs-freerange', 'Free-Run Omega-3 Eggs', 'Ande', 'eggs', '1 dozen', 6.49, 5.99, null, P + 'eggs-freerange.jpg', null, 'BC Egg Farms'],
    ['eggs-duck', 'Duck Eggs', 'Battakh Ande', 'eggs', '6 pack', 6.99, 6.49, null, P + 'eggs-duck.jpg', 'Limited', 'Tiwana Farms Pasture'],
    ['eggs-quail', 'Quail Eggs', 'Bater Ande', 'eggs', '18 pack', 5.49, 4.99, null, P + 'eggs-quail.jpg', null, 'Fraser Valley, BC'],

    // ---------- MEAT & POULTRY ----------
    ['chicken-whole', 'Whole Fresh Chicken', 'Murga', 'meat', 'approx. 2 kg', 18.99, 17.49, null, P + 'chicken-whole.jpg', 'Fresh Cut', 'Fraser Valley, BC'],
    ['chicken-breast', 'Boneless Chicken Breast', 'Chicken', 'meat', '1 kg', 17.99, 16.49, 19.99, P + 'chicken-breast.jpg', 'Fresh Cut', 'Fraser Valley, BC'],
    ['chicken-curry', 'Chicken Curry Cut (Skinless)', 'Chicken', 'meat', '1 kg', 12.99, 11.99, null, P + 'chicken-curry-cut.jpg', 'Fresh Cut', 'Fraser Valley, BC'],
    ['chicken-thighs-marinated', 'Marinated Thighs & Legs', 'Masala Chicken', 'meat', '1 kg', 15.99, 14.99, null, A + 'marinated_thighs_legs_1775874687829.png', 'House Special', 'Tiwana Farms Kitchen'],
    ['kashmiri-chicken', 'Kashmiri Marinated Chicken', 'Chicken', 'meat', '1 kg', 16.99, 15.99, null, A + 'kashmiri_chicken_1775873377642.png', 'House Special', 'Tiwana Farms Kitchen'],
    ['tandoori-wings', 'Tandoori Chicken Wings', 'Wings', 'meat', '1 kg', 13.99, 12.99, 15.99, A + 'tandoori_wings_1775873425345.png', 'Sale', 'Tiwana Farms Kitchen'],
    ['goat-meat', 'Fresh Goat Meat (Bone-in)', 'Bakra Meat', 'meat', '1 kg', 24.99, 22.99, null, A + 'goat_meat_1775873471125.png', 'Fresh Cut', 'BC Farms'],
    ['lamb-chops', 'Lamb Rib Chops', 'Lamb', 'meat', '500 g', 19.99, 18.49, null, P + 'lamb-chops.jpg', 'Fresh Cut', 'BC Farms'],
    ['ground-beef', 'Lean Ground Beef', 'Keema', 'meat', '1 lb', 7.99, 7.49, null, P + 'ground-beef.jpg', null, 'Canadian AAA'],
    ['ribeye', 'AAA Ribeye Steaks', 'Steak', 'meat', '2 pack (~700 g)', 26.99, 24.99, 29.99, P + 'ribeye.jpg', 'Sale', 'Canadian AAA'],
    ['beef-stew', 'Beef Stewing Cubes', 'Beef', 'meat', '1 lb', 9.49, 8.99, null, P + 'beef-stew.jpg', null, 'Canadian AAA'],

    // ---------- FARM SPECIALS / BUNDLES ----------
    ['box-punjabi', 'Punjabi Kitchen Box', 'Weekly Sabzi Box', 'specials', '12+ items', 39.99, 37.99, 49.99, A + 'tiwana_farm_harvest_1789220741305.jpg', 'Save $10', 'Tiwana Farms'],
    ['box-saag', 'Saag Feast Bundle', 'Sarson + Palak + Makki', 'specials', 'serves 6', 19.99, 18.99, 24.99, A + 'user_saag.jpg', 'Save $5', 'Tiwana Farms'],
    ['box-dairy', 'Dairy Trio', 'Doodh + Dahi + Paneer', 'specials', '4 L + 1.5 kg + 400 g', 19.99, 18.99, 21.77, P + 'paneer.jpg', 'Combo Deal', 'Tiwana Farms'],
    ['box-bbq', 'Tandoori BBQ Pack', 'Wings + Kashmiri + Thighs', 'specials', '3 kg', 42.99, 40.99, 46.97, A + 'farm_feast_hero_1775873364612.png', 'Combo Deal', 'Tiwana Farms Kitchen']
  ];

  const PRODUCTS = RAW.map(r => ({
    id: r[0], name: r[1], local: r[2], category: r[3], unit: r[4],
    price: r[5], store: r[6], was: r[7], image: r[8], badge: r[9], origin: r[10]
  }));

  const PROMO_CODES = {
    FRESH10: { type: 'percent', value: 10, label: '10% off your first order' },
    SAAG20: { type: 'category', category: 'greens', value: 20, label: '20% off Saag, Greens & Herbs' },
    FARM5: { type: 'flat', value: 5, min: 40, label: '$5 off orders over $40' }
  };

  const SHIPPING = {
    pickup: { label: 'Farm Store Pickup', fee: 0 },
    delivery: { label: 'Local Delivery (Surrey, Langley, Delta, Abbotsford)', fee: 6.99, freeOver: 75 }
  };

  const round = n => Math.round(n * 100) / 100;

  // Single source of truth for totals (used by the cart UI and re-checked on the server)
  function computeTotals(items, opts) {
    opts = opts || {};
    const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
    const lines = [];
    let subtotal = 0;
    (items || []).forEach(it => {
      const p = byId[it.id];
      const qty = Math.max(0, Math.min(99, parseInt(it.qty, 10) || 0));
      if (!p || !qty) return;
      const line = round(p.price * qty);
      subtotal += line;
      lines.push({ id: p.id, name: p.name, unit: p.unit, qty, price: p.price, total: line, category: p.category, image: p.image });
    });
    subtotal = round(subtotal);

    let discount = 0;
    let promo = null;
    const code = (opts.promo || '').trim().toUpperCase();
    if (code && PROMO_CODES[code]) {
      const pc = PROMO_CODES[code];
      if (pc.type === 'percent') discount = subtotal * pc.value / 100;
      if (pc.type === 'category') discount = lines.filter(l => l.category === pc.category).reduce((s, l) => s + l.total, 0) * pc.value / 100;
      if (pc.type === 'flat' && subtotal >= (pc.min || 0)) discount = pc.value;
      discount = round(Math.min(discount, subtotal));
      promo = { code, label: pc.label, valid: discount > 0 };
    } else if (code) {
      promo = { code, label: 'Code not recognised', valid: false };
    }

    const method = opts.fulfilment === 'delivery' ? 'delivery' : 'pickup';
    const ship = SHIPPING[method];
    const afterDiscount = subtotal - discount;
    const shipping = method === 'delivery' && subtotal > 0 && afterDiscount < ship.freeOver ? ship.fee : 0;
    // Basic groceries are zero-rated for GST/PST in BC
    const total = round(afterDiscount + shipping);
    const savings = round(lines.reduce((s, l) => {
      const p = byId[l.id];
      return s + (p.was ? (p.was - p.price) * l.qty : 0);
    }, 0) + discount);

    return { lines, subtotal, discount, promo, shipping, total, savings, fulfilment: method, itemCount: lines.reduce((s, l) => s + l.qty, 0) };
  }

  const api = { CATEGORIES, PRODUCTS, PROMO_CODES, SHIPPING, computeTotals };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TF = api;
})(typeof window !== 'undefined' ? window : this);
