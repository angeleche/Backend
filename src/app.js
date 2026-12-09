const express = require("express");
const mongoose = require("mongoose");
const Customer = require("./models/customers");
const dotenv = require("dotenv");
dotenv.config(); // Load environment variables from .env file
const app = express();
// const PORT = 3000;  Chnaged it to getting values from the environment variable
const PORT = process.env.PORT || 3000; // Use the PORT environment variable if available, otherwise default to 3000
const CONNECTION_STRING = process.env.CONNECTION_STRING;
mongoose.set("strictQuery", true);

// const json = {
//   "name": "Caleb Curry",
//   "industry": "Music",
//   "favoriteColors": [
//     "red", "blue", "green"
//   ],
//   "favoriteNumbers": [
//     5, 3, 7
//   ],
//   "favorite people": [{
//       "name": "mom",
//       "relationship": "parent"
//     },
//     {
//       "name": "dad",
//       "relationship": "parent"
//     }
//   ]
// }
const customers = [
  {
    name: "Caleb",
    industry: "music",
  },
  {
    name: "John",
    industry: "networking",
  },
  {
    name: "Sal",
    industry: "sports medicine",
  },
];

const customer1 = new Customer({
  name: "Caleb Curry",
  industry: "Music",
});

app.get("/", (req, res) => {
  res.send(customer1);
});
customer1.save().then((result) => {
  console.log("Customer saved:", result);
});
// app.post('/', (req, res) => {
//   // res.send({ data: json }); All the elements
//   // res.send({ name: json.name, industry: json.industry }); // Only the name and industry
//   res.send({ data: customers }); // All the elements

// });

app.post("/api/customers", (req, res) => {
  res.send({ data: customers }); // All the elements
});

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });   FOR THE PURPOSE OF CONNECTING MONGOOSE, WE HAVE TO START OUR APPLICATION BELOW

const start = async () => {
  try {
    await mongoose.connect(CONNECTION_STRING);
    // await mongoose.connect('mongodb+srv://angeleche7_db_user:Password@cluster0.vwivgkz.mongodb.net/customersDB');
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      //   console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Server running on http://localhost:`, PORT);
    });
  } catch (error) {
    console.log("Could not connect to MongoDB ", error.message);
  }
};

start();
