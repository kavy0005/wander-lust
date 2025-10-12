const express = require("express");
const mongoose = require("mongoose");
const Listing = require("./models/listing");
const path = require("path");
const method=require("method-override")
const app = express();
const ejsmate=require("ejs-mate")

// Fixed typo: view-engine → view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}))
app.use(method("_method"))
app.engine("ejs",ejsmate)
app.use(express.static(path.join(__dirname,"/public")))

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
// create route 
app.get("/listing/NEW",(req,res)=>{
  res.render("listing/new.ejs")
})
// show route
app.get("/listing/:id",async(req,res)=>{
 const {id}=req.params;
 const listing= await Listing.findById(id)
 res.render("listing/show.ejs",{listing})

})
app.get("/listing/:id/edit",async(req,res)=>{
   const {id}=req.params;
   const listing= await Listing.findById(id)
   res.render("listing/Edit.ejs",{listing})
})
app.post("/listing",async (req,res)=>{
  const nlisting= new  Listing(req.body.listing);
   await nlisting.save()
res.redirect("/listing")
})
app.put("/listing/:id",async(req,res)=>{
  const {id}=req.params;
 await Listing.findByIdAndUpdate(id,{...req.body.listing})
  res.redirect(`/listing/${id}`)
})
app.delete("/listing/:id", async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  res.redirect("/listing");
});
