import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/messagesDB";

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Message model
const messageSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    message: String,
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);

// Email transporter setup (use your credentials)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

// POST route to receive and email the message
app.post("/api/message", async (req, res) => {
  const { name, email, message } = req.body;
  console.log('Incoming message:', req.body); 

  try {
    // Save to DB
    const newMessage = new Message({ name, email, message });
    await newMessage.save();

console.log('Email credentials:', process.env.MAIL_USER, process.env.MAIL_PASS ? '✅' : '❌ Missing password');

    // Send email
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.MAIL_USER}>`,
      to: process.env.MAIL_RECEIVER,
      subject: "New Contact Message",
      text: `You received a new message:\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });
    console.log('✅ Email sent successfully');

    res.status(201).json({ message: "Message sent and emailed successfully!" });
  } catch (error) {
    console.error("Error sending message/email:", error);
    res.status(500).json({ message: "Server error. Please try again." });
  }
});

console.log('Loaded env:', {
  MAIL_USER: process.env.MAIL_USER,
  MAIL_PASS: process.env.MAIL_PASS ? '✅ Password set' : '❌ Missing password',
});


// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
