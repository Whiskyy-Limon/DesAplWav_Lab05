const { v4: uuidv4 } = require("uuid");
const NotificationRepository = require("../repositories/NotificationRepository");
const EmailService = require("./email/EmailService");

class NotificationService {
  constructor() {
    this.repo = new NotificationRepository();
    // Instanciar el EmailService solo si hay configuración
    if (process.env.MAILER_SERVICE && process.env.MAILER_EMAIL && process.env.MAILER_SECRET_KEY) {
      this.emailService = new EmailService();
    } else {
      this.emailService = null;
    }
  }

  create(type, message, ticketId) {
    const notification = {
      id: uuidv4(),
      type,
      message,
      status: "pending",
      ticketId,
      createdAt: new Date().toISOString(),
    };

    if (type === "email" && this.emailService) {
      this.emailService.sendEmail({
        to: process.env.MAILER_TO || process.env.MAILER_EMAIL,
        subject: "API RESTful - Alertas del sistema de Tickets",
        htmlBody: `<h1>${message}</h1>`,
      });
    }

    return this.repo.save(notification);
  }

  list() {
    return this.repo.findAll();
  }

  listByTicket(ticketId) {
    return this.repo.findAll().filter((n) => n.ticketId === ticketId);
  }
}

module.exports = NotificationService;
