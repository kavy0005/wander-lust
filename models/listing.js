const mongoose = require("mongoose");


const Schema = mongoose.Schema;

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
  filename: {
    type: String,
    default: "listingimage"
  },
  url: {
    type: String,
    default: "https://i.pinimg.com/736x/4c/78/4f/4c784f33a7e20b7260407b9975b982d0.jpg"
  }
}
,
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
