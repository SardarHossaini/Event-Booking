const nodemailer = require('nodemailer')
const dotenv = require('dotenv')

dotenv.config()

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

const createEmailTemplate = (title, content, color = '#4f46e5') => {
  return `<div style="background:#f4f7fb;padding:40px 20px;font-family:Arial,sans-serif;"> 
          <div style="max-width:600px;margin:auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.08);">
        <div style="background:${color};padding:30px;text-align:center;">
            <h1 style="color:white;margin:0;">${title}</h1>
        </div>

        <div style="padding:30px;">
            ${content}
        </div>

        <div style="background:#f9fafb;padding:20px;text-align:center;color:#9ca3af;font-size:13px;">
            © ${new Date().getFullYear()} Eventora. All rights reserved.
        </div>

    </div>
</div>
`
}

const sendBookingEmail = async (userEmail, userName, eventTitle) => {
  try {
    const html = createEmailTemplate(
      'Booking Confirmed ✅',
      ` <h2>Hello ${userName},</h2>

        <p style="font-size:16px;color:#4b5563;">
            Your booking has been successfully confirmed.
        </p>

        <div style="background:#f0fdf4;border-left:4px solid #16a34a;padding:20px;border-radius:8px;margin:20px 0;">
            <strong>Event:</strong> ${eventTitle}
        </div>

        <p style="font-size:16px;color:#4b5563;">
            Thank you for choosing Eventora. We look forward to seeing you at the event.
        </p>

        <p style="font-size:16px;">
            🎉 Have a wonderful experience!
        </p>
        `,
      '#16a34a'
    )

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: `Booking Confirmed: ${eventTitle}`,
      html,
    })

    console.log('Booking confirmation email sent to', userEmail)
  } catch (error) {
    console.error('Error sending booking email:', error)
  }
}

const sendOTPEmail = async (userEmail, otp, type) => {
  try {
    const isAccountVerification = type === 'account_verification'
    const subject = isAccountVerification
      ? 'Verify Your Eventora Account'
      : 'Confirm Your Event Booking'

    const title = isAccountVerification
      ? 'Account Verification'
      : 'Booking Verification'

    const color = isAccountVerification ? '#4f46e5' : '#f97316'

    const description = isAccountVerification
      ? 'Welcome to Eventora! Please verify your account using the OTP below.'
      : 'Please verify your booking using the OTP below.'

    const html = createEmailTemplate(
      title,
      `
        <p style="font-size:16px;color:#4b5563;">
            ${description}
        </p>

        <div style="text-align:center;margin:30px 0;">
            <div style="
                display:inline-block;
                padding:15px 30px;
                background:#f3f4f6;
                border-radius:10px;
                font-size:32px;
                font-weight:bold;
                letter-spacing:8px;
                color:${color};
            ">
                ${otp}
            </div>
        </div>

        <p style="font-size:14px;color:#6b7280;">
            This OTP will expire in 5 minutes.
        </p>

        <p style="font-size:14px;color:#6b7280;">
            If you did not request this, you can safely ignore this email.
        </p>
        `,
      color
    )

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject,
      html,
    })

    console.log(`OTP email sent to ${userEmail}`)
  } catch (error) {
    console.error('Error sending OTP email:', error)
  }
}

module.exports = {
  sendBookingEmail,
  sendOTPEmail,
}
