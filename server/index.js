
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello" });
});

app.post('/api/newUser', (req, res) => {
  const userName = req.body.name;
  console.log("Recieved:", userName);
  res.send({message: `Hello, ${userName}`});
});
const userSchema = new mongoose.Schema({
  name: String
});
const User = mongoose.model('User', userSchema);

app.post('/api/newUser', async (req, res) => {
  const userName = req.body.name;
  console.log("Received:", userName);
  
  try {
    const newUser = new User({ name: userName });
    await newUser.save(); 
    res.send({message: `Hello, ${userName}!`});
  } catch (err) {
    res.status(500).send({ error: "Failed to save user" });
  }
});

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
