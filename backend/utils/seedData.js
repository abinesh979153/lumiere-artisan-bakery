import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { Admin } from '../models/Admin.js';
import { User } from '../models/User.js';
import { Order } from '../models/Order.js';

export const seedInitialDatabase = async () => {
  try {
    // 1. Seed Categories if empty
    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      console.log('[Seed] Seeding initial bakery categories...');
      await Category.create([
        {
          name: 'Croissants',
          slug: 'croissants',
          description: 'Laminated with cultured Normandy butter and proved for 72 hours for an airy honeycomb crumb.',
          order: 1,
        },
        {
          name: 'Artisan Bread',
          slug: 'artisan-bread',
          description: 'Naturally leavened with our 14-year starter and baked on volcanic stone hearths.',
          order: 2,
        },
        {
          name: 'Cakes',
          slug: 'cakes',
          description: 'Haute patisserie entremets layered with Valrhona grands crus chocolates and pure vanilla caviar.',
          order: 3,
        },
        {
          name: 'Pastries',
          slug: 'pastries',
          description: 'Golden caramelized Breton pastries, spiced cardamom knots, and traditional French delicacies.',
          order: 4,
        },
      ]);
    }

    // 2. Seed Admin if empty
    const adminExists = await Admin.findOne({ email: 'admin@lumiere.fr' });
    const adminSeedPassword = process.env.ADMIN_SEED_PASSWORD;

    if (!adminExists && adminSeedPassword) {
      console.log('[Seed] Seeding administrator account...');
      await Admin.create({
        name: 'Master Baker Julian',
        email: 'admin@lumiere.fr',
        password: adminSeedPassword,
        permissions: ['dashboard', 'products', 'categories', 'orders', 'customers', 'inventory', 'analytics'],
      });
    } else if (!adminExists) {
      console.warn('[Seed] Admin seed skipped: ADMIN_SEED_PASSWORD is not configured.');
    }

    // 3. Seed Sample Customer if empty
    const customerExists = await User.findOne({ email: 'julien@lumiere.fr' });
    const customerSeedPassword = process.env.CUSTOMER_SEED_PASSWORD;
    let seededUser = customerExists;

    if (!customerExists && customerSeedPassword) {
      console.log('[Seed] Seeding demo customer account...');
      seededUser = await User.create({
        name: 'Julien Moreau',
        email: 'julien@lumiere.fr',
        password: customerSeedPassword,
        phone: '+33 6 12 34 56 78',
        role: 'customer',
      });
    } else if (!customerExists) {
      console.warn('[Seed] Demo customer skipped: CUSTOMER_SEED_PASSWORD is not configured.');
    }

    // 4. Seed Products if empty
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('[Seed] Seeding initial artisan products...');
      const createdProducts = await Product.create([
        {
          name: 'Normandy Butter Croissant',
          frenchName: 'Le Croissant Pur Beurre',
          slug: 'normandy-butter-croissant',
          category: 'Croissants',
          price: 4.80,
          description: 'Golden, paper-thin laminated pastry crafted with 84% butterfat Normandy AOP butter and 72-hour cold-fermented dough.',
          longDescription: 'Our signature morning jewel. We fold cultured French butter into slow-fermented organic wheat dough over three consecutive days. The result is an ethereal honeycomb crumb that shatters into delicate buttery crisps with each bite, releasing notes of toasted hazelnut and sweet cultured cream.',
          image: '/src/assets/images/hero_artisan_croissant_1793284035531.jpg',
          badge: 'Signature',
          isBestseller: true,
          fermentationTime: '72 Hours',
          ingredients: ['Stone-milled French T55 Flour', 'Normandy AOP Cultured Butter (84% M.F.)', 'Natural Sourdough Starter', 'Guérande Sea Salt', 'Spring Water', 'Organic Raw Cane Sugar'],
          allergens: ['Wheat / Gluten', 'Dairy (Milk)'],
          tastingNotes: ['Cultured sweet cream', 'Warm brioche', 'Toasted hazelnut', 'Honeyed flakes'],
          calories: 320,
          weight: '95g',
          stock: 35,
          lowStockThreshold: 8,
          isActive: true,
        },
        {
          name: 'Heirloom Country Sourdough',
          frenchName: 'Pain au Levain de Campagne',
          slug: 'heirloom-country-sourdough',
          category: 'Artisan Bread',
          price: 8.50,
          description: 'A deep-crusted, blistered sourdough boule naturally leavened with our 14-year-old wild starter and stone-ground heritage grains.',
          longDescription: 'Baked directly on volcanic hearth stones at 250°C. Our sourdough features an open, custardy crumb with subtle lactic tang and an intensely caramelized, blistered crust that crackles as it cools. Sustained energy with low glycemic impact from ancient stone-milled grains.',
          image: '/src/assets/images/product_sourdough_loaf_1793284036907.jpg',
          badge: 'Hearth-Baked',
          isBestseller: true,
          fermentationTime: '48 Hours',
          ingredients: ['Ancient Khorasan Flour', 'Organic Stone-ground Whole Wheat', 'Filtered Mountain Water', '14-Year Wild Levain Mother', 'Gray Salt of Guérande'],
          allergens: ['Wheat / Gluten'],
          tastingNotes: ['Gentle lactic acidity', 'Roasted malt', 'Wild clover', 'Dark molasses crust'],
          calories: 210,
          weight: '850g',
          stock: 22,
          lowStockThreshold: 5,
          isActive: true,
        },
        {
          name: 'Double Valrhona Pain au Chocolat',
          frenchName: 'Chocolatine Impériale',
          slug: 'double-valrhona-pain-au-chocolat',
          category: 'Croissants',
          price: 5.60,
          description: 'Crisp laminated layers enveloping two generous batons of single-origin 70% Guanaja Valrhona dark chocolate.',
          longDescription: 'A classic Parisian viennoiserie elevated to perfection. The bittersweet complexity of Guanaja 70% dark chocolate melts gently into warm, buttery folds of golden pastry, balanced by microscopic crystals of hand-harvested Atlantic sea salt.',
          image: '/src/assets/images/product_pain_au_chocolat_1793284037034.jpg',
          badge: 'Bestseller',
          isBestseller: true,
          fermentationTime: '48 Hours',
          ingredients: ['French T55 Wheat Flour', 'Normandy Charentes-Poitou Butter', 'Valrhona Guanaja 70% Chocolate', 'Organic Milk', 'Cane Sugar', 'Fleur de Sel'],
          allergens: ['Wheat / Gluten', 'Dairy (Milk)', 'Soy (Lecithin in chocolate)'],
          tastingNotes: ['Roasted cocoa nibs', 'Deep caramelized butter', 'Subtle floral fruitiness'],
          calories: 380,
          weight: '110g',
          stock: 28,
          lowStockThreshold: 6,
          isActive: true,
        },
        {
          name: 'L’Éclipse Noire Entremet',
          frenchName: 'Gâteau Haute Patisserie Éclipse',
          slug: 'leclipse-noire-entremet',
          category: 'Cakes',
          price: 12.00,
          description: 'Madagascan vanilla bean mousse, dark cacao mirror glaze, salted caramel crémeux, and 24k edible Florentine gold.',
          longDescription: 'Crafted by our master pastry chef over two days of precise layering. Beneath the mirror-sheen dark chocolate glaze lies a feather-light Madagascan Bourbon vanilla mousse, a fluid center of fleur de sel caramel, and a crunchy hazelnut praline feuilletine biscuit base.',
          image: '/src/assets/images/product_patisserie_cake_1793284037924.jpg',
          badge: 'Haute Pâtisserie',
          isBestseller: true,
          fermentationTime: 'Chilled 24h',
          ingredients: ['Valrhona 66% Caraïbe Dark Chocolate', 'Bourbon Vanilla Bean from Madagascar', 'Piedmont Hazelnuts', 'Organic Heavy Cream', 'Isigny Butter', '24K Edible Gold Leaf'],
          allergens: ['Tree Nuts (Hazelnut)', 'Dairy (Milk)', 'Eggs', 'Wheat / Gluten'],
          tastingNotes: ['Velvety cacao', 'Bourbon vanilla', 'Salted burnt caramel', 'Hazelnut crunch'],
          calories: 420,
          weight: '160g',
          stock: 14,
          lowStockThreshold: 4,
          isActive: true,
        },
        {
          name: 'Roasted Almond & Orange Blossom Croissant',
          frenchName: 'Croissant aux Amandes & Fleur d’Oranger',
          slug: 'roasted-almond-orange-croissant',
          category: 'Croissants',
          price: 6.20,
          description: 'Twice-baked butter croissant drenched in orange blossom syrup, filled with rich frangipane, and crowned with toasted sliced almonds.',
          longDescription: 'A tribute to classical French bakery repurposing at its most luxurious. Yesterday’s golden croissants are submerged in a delicate infusion of Moroccan orange blossom water and raw cane syrup, piped with almond cream, and baked until the almond crust turns nutty and crisp.',
          image: '/src/assets/images/hero_artisan_croissant_1793284035531.jpg',
          badge: 'Limited Morning Bake',
          isBestseller: false,
          fermentationTime: 'Double-Baked',
          ingredients: ['Pur Beurre Croissant Base', 'Valencia Almond Meal', 'French Butter', 'Free-range Eggs', 'Organic Orange Blossom Water', 'Powdered Cane Sugar'],
          allergens: ['Tree Nuts (Almonds)', 'Wheat / Gluten', 'Dairy (Milk)', 'Eggs'],
          tastingNotes: ['Floral citrus aroma', 'Nutty marzipan', 'Toasted almond crunch'],
          calories: 460,
          weight: '140g',
          stock: 18,
          lowStockThreshold: 5,
          isActive: true,
        },
        {
          name: 'Artisan Heritage Baguette',
          frenchName: 'Baguette Tradition Label Rouge',
          slug: 'artisan-heritage-baguette',
          category: 'Artisan Bread',
          price: 4.20,
          description: 'Award-winning French tradition baguette with pointed ears, deeply caramelized crust, and open honeycomb crumb.',
          longDescription: 'Made strictly adhering to the French Bread Decree of 1993: purely flour, spring water, sea salt, and wild levain without preservatives. Hand-shaped and baked on stone slabs for that unmistakable ringing crunch when gently squeezed.',
          image: '/src/assets/images/product_sourdough_loaf_1793284036907.jpg',
          badge: 'Daily Essential',
          isBestseller: true,
          fermentationTime: '36 Hours',
          ingredients: ['French Tradition Wheat Flour (Label Rouge)', 'Natural Levain', 'Pure Water', 'Fleur de Sel'],
          allergens: ['Wheat / Gluten'],
          tastingNotes: ['Crisp toasted grain', 'Buttery wheat sweetness', 'Earthy mineral crust'],
          calories: 180,
          weight: '300g',
          stock: 40,
          lowStockThreshold: 10,
          isActive: true,
        },
        {
          name: 'Raspberry Pistachio Tartlet',
          frenchName: 'Tartelette Framboises Sauvages & Pistache',
          slug: 'raspberry-pistachio-tartlet',
          category: 'Cakes',
          price: 9.80,
          description: 'Crisp sweet sable pastry shell, Sicilian Bronte pistachio frangipane, and fresh organic raspberries with lime zest.',
          longDescription: 'Hand-pressed butter pastry blind-baked to golden amber, lined with velvety Sicilian pistachio cream and adorned with freshly plucked raspberries glazed in wild strawberry coulis. A harmony of tart ruby fruit and emerald pistachio cream.',
          image: '/src/assets/images/product_patisserie_cake_1793284037924.jpg',
          badge: 'Seasonal',
          isBestseller: false,
          fermentationTime: 'Fresh Daily',
          ingredients: ['Organic French Strawberries/Raspberries', 'Sicilian Bronte Pistachio Paste', 'Sablé Pastry', 'AOP Butter', 'Tahitian Vanilla', 'Lime Zest'],
          allergens: ['Tree Nuts (Pistachio)', 'Wheat / Gluten', 'Dairy', 'Eggs'],
          tastingNotes: ['Tart fresh berries', 'Creamy rich pistachio', 'Buttery sable snap'],
          calories: 340,
          weight: '125g',
          stock: 12,
          lowStockThreshold: 4,
          isActive: true,
        },
        {
          name: 'Breton Kouign-Amann',
          frenchName: 'Kouign-Amann Pur Beurre de Bretagne',
          slug: 'breton-kouign-amann',
          category: 'Pastries',
          price: 5.40,
          description: 'Brittany’s caramelized butter pastry with a brittle candied sugar exterior and molten, flaky layered center.',
          longDescription: 'Literally meaning "butter cake" in Breton dialect. As the pastry bakes at high heat, layers of salted Normandy butter and organic sugar caramelize into a crisp, glass-like shell while the inside remains tender, moist, and luxuriously rich.',
          image: '/src/assets/images/product_pain_au_chocolat_1793284037034.jpg',
          badge: 'Baker’s Passion',
          isBestseller: true,
          fermentationTime: '24 Hours',
          ingredients: ['Unbleached Wheat Flour', 'Demi-Sel Brittany Butter', 'Turbinado Sugar', 'Natural Yeast', 'Sea Salt'],
          allergens: ['Wheat / Gluten', 'Dairy (Milk)'],
          tastingNotes: ['Brittle toffee glaze', 'Cultured salted butter', 'Deep caramel aroma'],
          calories: 390,
          weight: '105g',
          stock: 25,
          lowStockThreshold: 5,
          isActive: true,
        },
        {
          name: 'Feuilletée Cardamom Brioche Knot',
          frenchName: 'Brioche Feuilletée à la Cardamome',
          slug: 'cardamom-brioche-knot',
          category: 'Pastries',
          price: 5.20,
          description: 'Laminated brioche knotted with freshly crushed green cardamom pods and raw Swedish pearl sugar crystals.',
          longDescription: 'The intoxicating fragrant aroma of fresh-ground cardamom seeds blooms through whisper-thin folds of laminated brioche. Finished with pearl sugar that provides a pleasing acoustic crunch in contrast to the cloud-soft interior.',
          image: '/src/assets/images/hero_artisan_croissant_1793284035531.jpg',
          badge: 'Chef’s Favorite',
          isBestseller: false,
          fermentationTime: '36 Hours',
          ingredients: ['Stone-Milled Pastry Flour', 'Green Guatemalan Cardamom', 'Whole Milk', 'Cage-free Eggs', 'French Butter', 'Pearl Sugar'],
          allergens: ['Wheat / Gluten', 'Dairy (Milk)', 'Eggs'],
          tastingNotes: ['Aromatic citrus cardamom', 'Sweet butter cloud', 'Crisp pearl sugar'],
          calories: 330,
          weight: '115g',
          stock: 19,
          lowStockThreshold: 4,
          isActive: true,
        },
        {
          name: 'Roasted Walnut & Black Mission Fig Sourdough',
          frenchName: 'Pain au Levain Noix & Figues Moelleuses',
          slug: 'walnut-fig-sourdough',
          category: 'Artisan Bread',
          price: 9.20,
          description: 'A dark rye and spelt sourdough folded with toasted Grenoble walnuts and sweet dried black mission figs.',
          longDescription: 'Formulated to accompany aged cheeses and charcuterie. The gentle fruit sweetness of organic figs balances the earthy tannins of slow-roasted walnuts, wrapped in a naturally leavened loaf that stays fresh and fragrant for up to five days.',
          image: '/src/assets/images/product_sourdough_loaf_1793284036907.jpg',
          badge: 'Artisan Loaf',
          isBestseller: false,
          fermentationTime: '48 Hours',
          ingredients: ['Organic Rye & Spelt Flour', 'Grenoble Walnuts', 'Black Mission Figs', 'Wild Levain', 'Pure Spring Water', 'Sea Salt'],
          allergens: ['Tree Nuts (Walnuts)', 'Wheat / Rye / Gluten'],
          tastingNotes: ['Dried dark honey fig', 'Toasted earthy walnut', 'Subtle woodsy rye'],
          calories: 240,
          weight: '750g',
          stock: 15,
          lowStockThreshold: 5,
          isActive: true,
        },
        {
          name: 'Tahitian Vanilla Bean Mille-Feuille',
          frenchName: 'Mille-Feuille Caramélisé Vanille Bourbon',
          slug: 'tahitian-vanilla-mille-feuille',
          category: 'Cakes',
          price: 11.50,
          description: 'Three razor-thin slabs of inverted caramelized puff pastry layered with silky Tahitian vanilla mousseline.',
          longDescription: 'Inverted puff pastry (where butter encases the dough rather than dough encasing butter) produces unprecedented lightness. Caramelized to deep amber and piped with speckles of Tahitian vanilla caviar, then dusted with powdered sugar.',
          image: '/src/assets/images/product_patisserie_cake_1793284037924.jpg',
          badge: 'Classic Haute',
          isBestseller: false,
          fermentationTime: 'Daily Fresh',
          ingredients: ['Inverted Feuilletage Dough', 'Tahitian Vanilla Caviar', 'Normandy Pastry Cream', 'Isigny Butter', 'Organic Egg Yolks'],
          allergens: ['Wheat / Gluten', 'Dairy', 'Eggs'],
          tastingNotes: ['Crisp caramelized biscuit', 'Floral vanilla bean', 'Silky dairy richness'],
          calories: 410,
          weight: '135g',
          stock: 10,
          lowStockThreshold: 3,
          isActive: true,
        },
        {
          name: 'Traditional Bordeaux Cannelé (Pack of 3)',
          frenchName: 'Cannelés Bordelais Traditionnels',
          slug: 'traditional-bordeaux-cannele',
          category: 'Pastries',
          price: 8.00,
          description: 'Copper mold baked pastry with a thick caramelized beeswax shell and a custardy, rum-and-vanilla scented heart.',
          longDescription: 'Baked inside vintage copper fluted molds coated in pure local beeswax. The batter rests for 48 hours to develop its profound aroma of aged Caribbean dark rum and genuine Bourbon vanilla before meeting fierce oven temperatures.',
          image: '/src/assets/images/product_pain_au_chocolat_1793284037034.jpg',
          badge: 'Authentic Recipe',
          isBestseller: true,
          fermentationTime: '48h Batter Rest',
          ingredients: ['Beeswax & Butter Coating', 'Aged Dark Rum', 'Bourbon Vanilla Beans', 'Organic Eggs', 'Whole Milk', 'Flour'],
          allergens: ['Wheat / Gluten', 'Dairy (Milk)', 'Eggs', 'Alcohol traces'],
          tastingNotes: ['Dark caramel shell', 'Custardy soft crumb', 'Oak-aged rum vanilla'],
          calories: 140,
          weight: '60g each',
          stock: 30,
          lowStockThreshold: 8,
          isActive: true,
        },
      ]);

      // 5. Seed sample completed orders for analytics dashboard
      const orderCount = await Order.countDocuments();
      if (orderCount === 0 && createdProducts.length > 0 && seededUser) {
        console.log('[Seed] Seeding realistic sample order history...');
        await Order.create([
          {
            orderNumber: 'LUM-1084',
            user: seededUser?._id,
            customerName: 'Madame Céleste Vane',
            email: 'celeste.vane@artisan.fr',
            phone: '+33 6 42 11 98 44',
            fulfillmentType: 'delivery',
            shippingAddress: {
              street: '22 Place Vendôme',
              apartment: 'Apt 4B',
              city: 'Paris',
              postalCode: '75001',
              country: 'France',
            },
            items: [
              {
                product: createdProducts[0]._id,
                name: createdProducts[0].name,
                price: createdProducts[0].price,
                quantity: 4,
                image: createdProducts[0].image,
                specialInstructions: 'Pack in signature golden box please',
              },
              {
                product: createdProducts[2]._id,
                name: createdProducts[2].name,
                price: createdProducts[2].price,
                quantity: 2,
                image: createdProducts[2].image,
              },
            ],
            subtotal: 30.40,
            deliveryFee: 4.50,
            total: 34.90,
            paymentStatus: 'paid',
            paymentMethod: 'razorpay',
            orderStatus: 'Delivered',
            razorpayOrderId: 'order_seed_001',
            razorpayPaymentId: 'pay_seed_001',
            statusHistory: [
              { status: 'Confirmed', note: 'Order placed via online shop' },
              { status: 'Preparing', note: 'Hearth baking complete' },
              { status: 'Delivered', note: 'Delivered to concierge' },
            ],
          },
          {
            orderNumber: 'LUM-1085',
            user: seededUser?._id,
            customerName: 'Chef Henri Dubois',
            email: 'henri.dubois@gourmet.com',
            phone: '+33 6 55 90 22 13',
            fulfillmentType: 'pickup',
            pickupTime: 'Today at 10:30 AM',
            items: [
              {
                product: createdProducts[1]._id,
                name: createdProducts[1].name,
                price: createdProducts[1].price,
                quantity: 2,
                image: createdProducts[1].image,
              },
              {
                product: createdProducts[3]._id,
                name: createdProducts[3].name,
                price: createdProducts[3].price,
                quantity: 1,
                image: createdProducts[3].image,
              },
            ],
            subtotal: 29.00,
            deliveryFee: 0,
            total: 29.00,
            paymentStatus: 'paid',
            paymentMethod: 'razorpay',
            orderStatus: 'Preparing',
            razorpayOrderId: 'order_seed_002',
            razorpayPaymentId: 'pay_seed_002',
            statusHistory: [
              { status: 'Confirmed', note: 'Payment verified' },
              { status: 'Preparing', note: 'Currently glazing entremet' },
            ],
          },
        ]);
      }
    }

    console.log('[Seed] Database initialization verified.');
  } catch (err) {
    console.error('[Seed] Database seeding warning:', err.message);
  }
};
