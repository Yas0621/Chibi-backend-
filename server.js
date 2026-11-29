
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Allow Chibi's frontend to connect
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/", (req, res) => {
  res.send("Chibi backend is running!");
});

// Chat endpoint (temporary test version)
app.post("/api/chat", (req, res) => {
  const messages = req.body.messages || [];
  const lastMessage = messages[messages.length - 1];

  if (!lastMessage || !lastMessage.content) {
    return res.status(400).json({ error: "No message provided." });
  }

  res.json({
    reply: `Hello! I'm Chibi! I received your message: "${lastMessage.content}"`
  });
});

app.listen(PORT, () => {
  console.log(`Chibi server running on port ${PORT}`);
});
