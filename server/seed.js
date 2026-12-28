// Fills an empty database with sample products and a demo admin account,
// so the live demo has something to show.
// Runs on server start when SEED_DEMO_DATA=true, or by hand with npm run seed.
// DEMO_ADMIN_EMAIL: an account to make admin (or create, with DEMO_ADMIN_PASSWORD).
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Product = require("./models/Product");
const User = require("./models/User");

const items = [
  ["Classic Cotton Tee", "men", "nike", 25, 19],
  ["Slim Fit Denim Jeans", "men", "levi", 60, 0],
  ["Running Shoes", "footwear", "adidas", 90, 75],
  ["Summer Floral Dress", "women", "zara", 55, 45],
  ["Hooded Sweatshirt", "women", "h&m", 40, 0],
  ["Kids Sports Jacket", "kids", "puma", 35, 29],
  ["Leather Wallet", "accessories", "levi", 30, 0],
  ["Training Sneakers", "footwear", "puma", 80, 65],
];

// Adds sample products if the shop is empty, and makes DEMO_ADMIN_EMAIL an admin.
async function seedDemoData({ demoMode = false } = {}) {

  if ((await Product.countDocuments()) === 0) {
    await Product.insertMany(
      items.map(([title, category, brand, price, salePrice], i) => ({
        title,
        description: `${title} from our demo catalog.`,
        category,
        brand,
        price,
        salePrice,
        totalStock: 50,
        averageReview: 0,
        image: `https://picsum.photos/seed/shop${i + 1}/600/600`,
      }))
    );
    console.log(`Added ${items.length} sample products`);
  } else {
    console.log("Products already exist, skipping");
  }

  // Public demo accounts, only for the throwaway in-memory demo database
  if (demoMode) {
    const demoAccounts = [
      { userName: "demoadmin", email: "admin@demo.com", role: "admin" },
      { userName: "demouser", email: "user@demo.com", role: "user" },
    ];
    for (const account of demoAccounts) {
      if (!(await User.findOne({ email: account.email }))) {
        await User.create({
          ...account,
          password: await bcrypt.hash("demo1234", 12),
        });
      }
    }
    console.log("Demo accounts ready: admin@demo.com and user@demo.com");
  }

  const email = process.env.DEMO_ADMIN_EMAIL;
  const password = process.env.DEMO_ADMIN_PASSWORD;
  if (email) {
    const existing = await User.findOne({ email });
    if (existing && existing.role !== "admin") {
      existing.role = "admin";
      await existing.save();
      console.log(`Made ${email} an admin`);
    } else if (!existing && password) {
      await User.create({
        userName: "admin",
        email,
        password: await bcrypt.hash(password, 12),
        role: "admin",
      });
      console.log(`Created admin account ${email}`);
    }
  }
}

module.exports = seedDemoData;

if (require.main === module) {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(seedDemoData)
    .then(() => mongoose.disconnect())
    .catch((e) => {
      console.error(e);
      process.exit(1);
    });
}
