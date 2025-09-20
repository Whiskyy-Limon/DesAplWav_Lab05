const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const ticketRoutes = require("./routes/ticket.routes");
const notificationRoutes = require("./routes/notification.routes");
const { errorHandler, notFound } = require("./middlewares/errorHandler");

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Root
app.get("/", (req, res) => {
  res.send("¡Bienvenido a la API RESTful!");
});

// Base routes
app.use("/tickets", ticketRoutes);
app.use("/notifications", notificationRoutes);

// 404 y manejo global de errores
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
