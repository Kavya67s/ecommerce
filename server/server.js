    require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRouter = require("./routes/auth/auth-routes");
const adminProductsRouter = require("./routes/admin/products-routes");
const adminOrderRouter = require("./routes/admin/order-routes");

const shopProductsRouter = require("./routes/shop/products-routes");
const shopCartRouter = require("./routes/shop/cart-routes");
const shopAddressRouter = require("./routes/shop/address-routes");
const shopOrderRouter = require("./routes/shop/order-routes");
const shopSearchRouter = require("./routes/shop/search-routes");
const shopReviewRouter = require("./routes/shop/review-routes");

const commonFeatureRouter = require("./routes/common/feature-routes");

//create a database connection -> u can also
//create a separate file for this and then import/use that file here

// Uses MONGO_URL when set. Without it (the free live demo), the server starts
// its own in-memory MongoDB and fills it with sample data on every start.
async function connectDatabase() {
  let url = process.env.MONGO_URL;
  const demoMode = !url;
  if (demoMode) {
    const { MongoMemoryServer } = require("mongodb-memory-server");
    const memoryServer = await MongoMemoryServer.create();
    url = memoryServer.getUri("ecommerce");
    console.log("No MONGO_URL set, using an in-memory demo database");
  }
  await mongoose.connect(url);
  console.log("MongoDB connected");
  if (demoMode || process.env.SEED_DEMO_DATA === "true") {
    await require("./seed")({ demoMode });
  }
}

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Needed so secure cookies work behind the hosting provider's proxy
app.set("trust proxy", 1);

app.use(
  cors({
    origin: CLIENT_URL.split(","),
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json({ limit: "5mb" })); // room for demo images stored inline
app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", authRouter);
app.use("/api/admin/products", adminProductsRouter);
app.use("/api/admin/orders", adminOrderRouter);

app.use("/api/shop/products", shopProductsRouter);
app.use("/api/shop/cart", shopCartRouter);
app.use("/api/shop/address", shopAddressRouter);
app.use("/api/shop/order", shopOrderRouter);
app.use("/api/shop/search", shopSearchRouter);
app.use("/api/shop/review", shopReviewRouter);

app.use("/api/common/feature", commonFeatureRouter);

// Serve the built React shop from the same server, so the site and the API
// share one address and the login cookie works.
const path = require("path");
const fs = require("fs");
const clientDist = path.join(__dirname, "..", "client", "dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get(/^\/(?!api\/).*/, (req, res) =>
    res.sendFile(path.join(clientDist, "index.html"))
  );
}

// Start taking requests only once the database (and demo data) is ready, so the
// first visitor after the app wakes up never sees an empty shop.
connectDatabase()
  .catch((error) => console.log(error))
  .finally(() =>
    app.listen(PORT, () => console.log(`Server is now running on port ${PORT}`))
  );
