const mongoose = require("mongoose");

// ✅ Capital "S" — Mongoose uses Schema (not schema)
const Schema = mongoose.Schema;

// ✅ Define your schema properly
const listSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    set: (v) =>
      v === ""
        ? "https://i.pinimg.com/736x/4c/78/4f/4c784f33a7e20b7260407b9975b982d0.jpg"
        : v
  },
  price: {
    type: Number
  },
  location: {
    type: String
  },
  country: {
    type: String
  }
});

// ✅ Capital "M" — use mongoose.model()
const Listing = mongoose.model("Listing", listSchema);

module.exports = Listing;
