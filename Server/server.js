
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let settings = {
  gameName: "Dragon Vs Tiger",
  gameTimer: 3,
  startingPoints: 1000,
  sound: "on"
};

app.get("/", (req, res) => {
  res.send("Dragon Vs Tiger Server is running!");
});

app.get("/settings", (req, res) => {
  res.json(settings);
});

app.post("/settings", (req, res) => {
  settings = {
    ...settings,
    ...req.body
  };

  res.json({
    success: true,
    settings
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
