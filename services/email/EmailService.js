const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
dotenv.config();

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: process.env.MAILER_SERVICE,
      auth: {
        user: process.env.MAILER_EMAIL,
        pass: process.env.MAILER_SECRET_KEY,
      },
    });
  }

  async sendEmail({ to, subject, htmlBody }) {
    try {
      const info = await this.transporter.sendMail({
        to,
        subject,
        html: htmlBody,
      });
      console.log("Email enviado:", info.response);
      return true;
    } catch (err) {
      console.error("Error enviando el email:", err.message);
      return false;
    }
  }
}

module.exports = EmailService;
