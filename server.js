// server.js
// Minimal Express API with CORS + health check

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Use env vars in production (Render)
const VALID_PIN = process.env.VALID_PIN || "123456";
const ALLOWED_ORIGIN = process.env.CORS_ORIGIN || "*"; // set to your domain later

app.use(express.json());

// CORS: lock this down in prod by setting CORS_ORIGIN on Render
app.use(cors({
  origin: ALLOWED_ORIGIN === "*" ? true : [ALLOWED_ORIGIN, "http://localhost:5500", "http://127.0.0.1:5500"],
}));

// Simple health check (Render can use this)
app.get("/health", (req, res) => res.send("ok"));

// PIN validation
app.post("/validate-pin", (req, res) => {
  const { pin } = req.body || {};
  return res.json({ valid: pin === VALID_PIN });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
