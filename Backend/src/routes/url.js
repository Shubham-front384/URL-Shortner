const express = require("express");
const {
  handleGenerateUrlLink,
  handleGenerateLink,
  handleAnalytic,
} = require("../controller/url");

const urlRouter = express.Router();

// Create short URL
urlRouter.post("/", handleGenerateUrlLink);

// Analytics route (specific first)
urlRouter.get("/analytics/:id", handleAnalytic);

// Redirect route (dynamic last)
urlRouter.get("/:id", handleGenerateLink);

module.exports = urlRouter;