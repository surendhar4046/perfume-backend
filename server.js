import express from "express";
import Razorpay from "razorpay";
import bodyParser from "body-parser";
import cors from "cors";
import mongoose from "mongoose";

import productRoutes from "./routes/productRoutes.js";
 // 👈 import our products API

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Connect MongoDB
mongoose.connect("mongodb://localhost:27017/perfumeDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Error:", err));

// ✅ Razorpay Setup
const razorpay = new Razorpay({
  key_id: "rzp_test_R78AogO0lbbG91",
  key_secret: "cLZaZdz98rW1l9rAy5U0GG25",
});

// ✅ Razorpay Routes
app.post("/order", async (req, res) => {
  try {
    const { amount } = req.body;   // 👈 take dynamic amount from request
    const options = {
      amount: amount * 100,        // Razorpay expects paise
      currency: "INR",
      receipt: "order_rcptid_" + Date.now()
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.post("/verify", (req, res) => {
  res.json({ status: "Payment verification not yet implemented" });
});

// ✅ Product Routes
app.use("/api/products", productRoutes);

// Default Route
app.get("/", (req, res) => {
  res.send("Perfume Backend Running ✅");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
