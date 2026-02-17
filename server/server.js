require("dotenv").config();

const Groq = require("groq-sdk");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const aiRoutes = require("./routes/ai");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function testGroq() {
  const response = await groq.chat.completions.create({
    messages: [{ role: "user", content: "Hello!" }],
    model: "llama-3.3-70b-versatile",
  });

  console.log(response.choices[0].message.content);
}

testGroq();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"));

app.get("/", (req, res) => {
  res.send("Server working");
});

app.use("/ai", aiRoutes);

app.listen(5000, () =>
  console.log("Server running on port 5000")
);
