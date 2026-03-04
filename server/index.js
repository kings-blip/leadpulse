const express = require('express')
const nodemailer = require('nodemailer')
const cors = require('cors')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

// Email transporter
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
})

// Send auto-reply email
app.post('/api/notify', async (req, res) => {
  const { name, email, message } = req.body

  try {
    // Email to the lead
    await transporter.sendMail({
      from: `"Kings | LeadPulse" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Hey ${name}, we got your request 🔥`,
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 32px;">
          <div style="background: linear-gradient(135deg, #7c3aed, #4f46e5); border-radius: 16px; padding: 32px; text-align: center; margin-bottom: 24px;">
            <h1 style="color: white; margin: 0; font-size: 24px;">🔥 LeadPulse</h1>
            <p style="color: #c4b5fd; margin: 8px 0 0;">Never miss a lead again</p>
          </div>
          
          <h2 style="color: #111; font-size: 20px;">Hey ${name}! 👋</h2>
          <p style="color: #555; line-height: 1.6;">
            Thanks for reaching out. We've received your request and will be in touch within minutes.
          </p>
          
          <div style="background: #f5f3ff; border-radius: 12px; padding: 16px; margin: 24px 0;">
            <p style="color: #7c3aed; font-weight: 600; margin: 0 0 8px;">Your message:</p>
            <p style="color: #555; margin: 0; font-style: italic;">"${message}"</p>
          </div>

          <a href="${process.env.BOOKING_LINK}" 
             style="display: block; background: #7c3aed; color: white; text-align: center; padding: 16px; border-radius: 12px; text-decoration: none; font-weight: 600; font-size: 16px; margin: 24px 0;">
            📅 Book Your Free Call Now
          </a>

          <p style="color: #999; font-size: 13px; text-align: center;">
            If you didn't submit this request, you can ignore this email.
          </p>
        </div>
      `,
    })

    // Email to consultant
    await transporter.sendMail({
      from: `"LeadPulse Alert" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `🔥 New Lead: ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 32px;">
          <h2 style="color: #111;">🔥 New Lead Received</h2>
          <div style="background: #f5f3ff; border-radius: 12px; padding: 20px;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong> ${message}</p>
          </div>
          <p style="color: #7c3aed; font-weight: 600; margin-top: 16px;">
            ⚡ Auto-reply sent to lead instantly.
          </p>
        </div>
      `,
    })

    res.json({ success: true })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to send email' })
  }
})

app.listen(3001, () => {
  console.log('LeadPulse server running on port 3001 🚀')
})