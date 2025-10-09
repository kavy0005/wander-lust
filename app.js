const express = require("express");
const mongoose = require("mongoose");
const Listing = require("./models/listing");

const app = express();

main().catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
  console.log("✅ MongoDB connected successfully!");
}

app.listen(8080, () => {
  console.log("🚀 Server is listening on port 8080");
});

app.get("/", (req, res) => {
  res.send("Server is running fine 🚀");
});

app.get("/listing", async (req, res) => {
  const userlist = new Listing({
    title: "Pent House",
    description:
      "Luxury penthouse with all facilities — bar, pool, lounge, basketball court.",
    price: 1500,
    location: "Infinity Castle",
    country: "Japan"
  });

  await userlist.save();
  res.send(userlist);
});
