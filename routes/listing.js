const express = require("express");
const router = express.Router();

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isOwner,isLoggedIn, validateListing } = require("../middleware.js");

//index route to show all listings
router.get("/",wrapAsync(async (req,res) =>{
   const allListings = await Listing.find({});
   res.render("listings/index.ejs",{allListings});
}));
//create route to create a new listing
router.get("/new", isLoggedIn,wrapAsync(async(req,res) =>{
    res.render("listings/new.ejs");
}));
//show route to show a single listing
router.get("/:id", wrapAsync(async (req,res) =>{
    const {id}=req.params;
    const listing = await Listing.findById(id).populate({path: "reviews",populate: {"path": "author"}}).populate("owner");
    if (!listing) {
        req.flash("error", "Listing Not Found");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
}));

// POST route to create a new listing
router.post("/", isLoggedIn, validateListing, wrapAsync(async (req, res) => {
        let newListing=new Listing(req.body.listing);

        newListing.owner = req.user._id;

        await newListing.save();

        req.flash("success", "New Listing Created Successfully!");
        res.redirect("/listings");
}));
//edit route to edit a listing
router.get("/:id/edit", isLoggedIn,isOwner,wrapAsync(async (req,res) =>{
    const {id}=req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing Not Found");
        return res.redirect("/listings");
    }
    res.render("listings/edit.ejs",{listing});
}))
//update route to update a listing
router.put("/:id",isLoggedIn,isOwner,validateListing,wrapAsync(async (req,res) =>{
    let {id}=req.params;
    const updatedListing = await Listing.findByIdAndUpdate(id,req.body.listing,{ runValidators: true });
    if (!updatedListing) {
        req.flash("error", "Listing Not Found");
        return res.redirect("/listings");
    }
    req.flash("success", "Listing Updated Successfully!");
    res.redirect(`/listings/${id}`);

}));
//delete route for delete listing
router.delete("/:id", isLoggedIn,isOwner,wrapAsync(async (req, res) => {
    let {id} =req.params;
    let deletedlisting = await Listing.findByIdAndDelete(id);

    if (!deletedlisting) {
        req.flash("error", "Listing Not Found");
        return res.redirect("/listings");
    }

    req.flash("success", "Listing Deleted Successfully!");
    return res.redirect("/listings");
}));

module.exports = router;