const express = require(`express`);
const app = express();

const UserRoutes = require(`./routes`);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(`/api`,UserRoutes);

module.exports = app;
