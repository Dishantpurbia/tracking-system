const express = require(`express`);
const app = express();

const UserRoutes = require(`./routes`);
const { globalErrorHandler } = require(`./middleware/error-middleware`);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(`/api`,UserRoutes);
app.use(globalErrorHandler);

module.exports = app;
