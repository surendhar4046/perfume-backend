import express from "express";
import Razorpay from "razorpay";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Replace with your Razorpay Test Keys
const razorpay = new Razorpay({
  key_id: "rzp_test_R78AogO0lbbG91",
  key_secret: "cLZaZdz98rW1l9rAy5U0GG25",
});

// Route to create order
app.post("/order", async (req, res) => {
  try {
    const options = {
      amount: 10000, // amount in paise (10000 = ₹100)
      currency: "INR",
      receipt: "order_rcptid_11"
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Route to verify payment
app.post("/verify", (req, res) => {
  // Later you can verify signature here
  res.json({ status: "Payment verification not yet implemented" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
