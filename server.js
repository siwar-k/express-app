const express = require("express");
const path = require("path");
const checkWorkingHours = require("./middlewares/checkWorkingHours");

const app = express();
const PORT = 3000;

// Moteur de template EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Fichiers statiques (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Middleware appliqué à toutes les routes
app.use(checkWorkingHours);

// Routes
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

app.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});