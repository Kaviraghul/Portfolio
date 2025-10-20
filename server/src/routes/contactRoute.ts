require("dotenv").config();
import { Router } from "express";
import Contact from "../models/Contact";
import nodemailer from "nodemailer";
import twilio from "twilio";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // ✅ Save to Database
    const newContact = new Contact({ name, email, subject, message });
    await newContact.save();

    // ✅ Send Email to Admin
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: email,
        to: process.env.EMAIL_USER,
        subject: `New Contact Message: ${subject}`,
        text: `From: ${name}\nEmail: ${email}\n\n${message}`,
      });

      console.log("✅ Email sent to admin");
    } catch (emailError) {
      console.error("❌ Email sending failed:", emailError);
    }

    // ✅ Send WhatsApp Alert
    try {
      const client = require("twilio")(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      );

      await client.messages.create({
        from: process.env.TWILIO_WHATSAPP_NUMBER,
        to: process.env.MY_WHATSAPP_NUMBER || "whatsapp:+919952644083",
        body: `📩 New Contact Form Submission!
          👤 Name: ${name}
          📧 Email: ${email}
          📝 Subject: ${subject}
          💬 Message: ${message}`,
      });

      console.log("✅ WhatsApp alert sent");
    } catch (whatsappError) {
      console.error("❌ WhatsApp sending failed:", whatsappError);
    }

    res.status(201).json({
      success: true,
      message: "Message received, saved, and alerts sent ✅",
    });
  } catch (error) {
    console.error("❌ Error in contact route:", error);
    res.status(500).json({ success: false, error });
  }
});

export default router;
