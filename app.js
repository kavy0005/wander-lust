const express = require("express");
const mongoose = require("mongoose");
const Listing = require("./models/listing");
const path = require("path");
const app = express();

// Fixed typo: view-engine → view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

main().catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
  console.log(" MongoDB connected successfully!");
}

app.listen(8080, () => {
  console.log(" Server is listening on port 8080");
});

app.get("/", (req, res) => {
  res.send("Server is running fine ");
});

// Route to render listings
app.get("/listing", async (req, res) => {
  const allisting = await Listing.find({});
  // Fixed: remove leading slash and .ejs
  res.render("listing/index", { allisting });
});
