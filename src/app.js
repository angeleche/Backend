const express = require("express");
const mongoose = require("mongoose");
const Customer = require("./models/customers");
const dotenv = require("dotenv");
// Node's resolver can fail on SRV lookups (mongodb+srv) with the system DNS; use public DNS instead
require("dns").setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config(); // Load environment variables from .env file
const app = express();
app.use(express.json()); // Parse JSON request bodies so req.body is populated
// const PORT = 3000;  Chnaged it to getting values from the environment variable
const PORT = process.env.PORT; // Use the PORT environment variable if available, otherwise default to 3000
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
// const customers = [
//   {
//     name: "Caleb",
//     industry: "music",
//   },
//   {
//     name: "John",
//     industry: "networking",
//   },
//   {
//     name: "Sal",
//     industry: "sports medicine",
//   },
// ];

const customer1 = new Customer({
  name: "barry",
  industry: "technology",
});

app.get("/", (req, res) => {
  res.send(customer1);
});
// app.post('/', (req, res) => {
//   // res.send({ data: json }); All the elements
//   // res.send({ name: json.name, industry: json.industry }); // Only the name and industry
//   res.send({ data: customers }); // All the elements

// });

app.post("/api/customers", (req, res) => {
  res.send({ data: customers }); // All the elements
});

app.post("/api/add-customer", async (req, res) => {
  console.log("Adding a new customer:", req.body); // Log the request body to see what data is being sent
  try {
    const customer = new Customer(req.body);
    await customer.save();
    res.status(201).send({ data: customer });
  } catch (error) {
    console.error("Error adding customer:", error);
    res.status(500).send({ error: "Could not add customer." });
  }
});

//get a speciific customer by id
// app.get("/api/customers/:id", async (req, res) => {
//   res.json({requestParams:req.params});
// });

app.get("/api/customers/:id", async (req, res) => {
  try {
    console.log({
      requestParams: req.params,
      requestQuery: req.query,
    });
    const { id: customerId } = req.params;
    console.log(customerId);
    const customer = await Customer.findById(customerId);
    console.log(customer);
    if (!customer) {
      return res.status(404).json({ error: "User not found" });
    }else{
       res.json({ customer });
    }
  } catch (error) {
    console.error("Error fetching customer:", error);
    res.status(500).send({ error: "An error occurred while fetching the customer." });
  }
});

// Update (replace) a customer by id
app.put("/api/customers/:id", async (req, res) => {
  try {
    const customerId = req.params.id;
    const result = await Customer.replaceOne({ _id: customerId }, req.body);
    console.log(result);
    res.json({ updatedCount: result.modifiedCount });
  } catch (error) {
    console.error("Error updating customer:", error);
    res.status(500).send({ error: "An error occurred while updating the customer." });
  }
});


// Delete a customer by id
app.delete("/api/customers/:id", async (req, res) => {
  try {
    const customerId = req.params.id;
    const result = await Customer.deleteOne({ _id: customerId });
    res.json({ deletedCount: result.deletedCount });
  } catch (error) {
    console.error("Error deleting customer:", error);
    res.status(500).send({ error: "An error occurred while deleting the customer." });
  }
});

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });   FOR THE PURPOSE OF CONNECTING MONGOOSE, WE HAVE TO START OUR APPLICATION BELOW


//Get All Customers In the database
app.get("/api/customers", async (req, res) => {
  try { // try and catch block to handle any errors that may occur during the database operation
    const result = await Customer.find();
    res.send({ data: result });
  } catch (error) {
    console.error("Error fetching customers:", error);
    res.status(500).send({ error: "An error occurred while fetching customers." });
  }
});

const start = async () => {
  try {
    await mongoose.connect(CONNECTION_STRING);
    // await mongoose.connect('mongodb+srv://angeleche7_db_user:Password@cluster0.vwivgkz.mongodb.net/customersDB');
    console.log("Connected to MongoDB");

    // Save only after the connection is established, otherwise Mongoose buffers and times out
      
    const result = await customer1.save();
    console.log("Customer saved:", result);
  

    app.listen(PORT, () => {
      //   console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Server running on http://localhost:`, PORT);
    });
  } catch (error) {
    console.log("Could not connect to MongoDB ", error.message);
  }
};

start();
