const express = require("express");
const urlRouter = require("./routes/url");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Mount router correctly
app.use("/url", urlRouter);

module.exports = app;