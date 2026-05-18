const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.post('/api/newUser', (req, res) => {
  const userName = req.body.name;
  console.log("Recieved:", userName);
  res.send({message: `Hello, ${userName}!`});
});

app.get('/api/getUser', async (req, res) => {
  try {
    const lastUser = await User.findOne().sort({ _id: -1 });
    if (lastUser) {
      res.send({ 
        message: `Hello, ${lastUser.name}!`,
        name: lastUser.name 
      });
    } else {
      res.send({ message: "", name: "" });
    }
  } catch (err) {
    res.status(500).send({ error: "Failed to fetch user" });
  }
});


// Database Connection
const PORT = process.env.PORT || 5000;

if (!process.env.MONGO_URI) {
  console.error("Error: MONGO_URI is no worky");
} else {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log("MongoDB Connected");
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.log("DB Connection Error:", err));
  }
