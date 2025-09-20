const TicketService = require("../services/TicketService");
const service = new TicketService();

const httpError = (message, status = 400) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

exports.create = (req, res, next) => {
  try {
    const { title, description, priority } = req.body;
    if (!title || !description) throw httpError("title y description son requeridos", 400);
    const ticket = service.createTicket({ title, description, priority });
    res.status(201).json(ticket);
  } catch (err) {
    next(err);
  }
};

exports.list = (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    res.status(200).json(service.list({ page, limit }));
  } catch (err) {
    next(err);
  }
};

exports.assign = (req, res, next) => {
  try {
    const { id } = req.params;
    const { user } = req.body;
    if (!user) throw httpError("El campo user es requerido", 400);
    const ticket = service.assignTicket(id, user);
    if (!ticket) throw httpError("Ticket no encontrado", 404);
    res.status(200).json(ticket);
  } catch (err) {
    next(err);
  }
};

exports.changeStatus = (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) throw httpError("El campo status es requerido", 400);
    const ticket = service.changeStatus(id, status);
    if (!ticket) throw httpError("Ticket no encontrado", 404);
    res.status(200).json(ticket);
  } catch (err) {
    next(err);
  }
};

exports.delete = (req, res, next) => {
  try {
    service.deleteTicket(req.params.id);
    res.json({ message: "Ticket eliminado correctamente" });
  } catch (err) {
    next(err);
  }
};

exports.notifications = (req, res, next) => {
  try {
    const { id } = req.params;
    const notes = service.getNotificationsByTicket(id);
    if (!notes) throw httpError("Ticket no encontrado", 404);
    res.status(200).json(notes);
  } catch (err) {
    next(err);
  }
};
