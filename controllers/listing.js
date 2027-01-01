const Listing = require("../models/listing.js");

//index route to show all listings
module.exports.index = async (req,res) =>{
   const allListings = await Listing.find({});
   res.render("listings/index.ejs",{allListings});
};

//create route to render the new listing form
module.exports.renderNewListingform = async(req,res) =>{
    res.render("listings/new.ejs");
};

//show route to show a single listing
module.exports.showListing = async (req,res) =>{
    const {id}=req.params;
    const listing = await Listing.findById(id).populate({path: "reviews",populate: {"path": "author"}}).populate("owner");
    if (!listing) {
        req.flash("error", "Listing Not Found");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
};

//create route to create a new listing
module.exports.createListing = async (req, res) => {
        let url = req.file.path
        let filename = req.file.filename;
        let newListing=new Listing(req.body.listing);

        newListing.owner = req.user._id;
        newListing.image={url,filename};
        await newListing.save();

        req.flash("success", "New Listing Created Successfully!");
        res.redirect("/listings");
};

//edit route to render the edit listing form
module.exports.renderEditListingform = async (req,res) =>{
    const {id}=req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing Not Found");
        return res.redirect("/listings");
    }
    res.render("listings/edit.ejs",{listing});
};

//update route to update a listing
module.exports.updateListing = async (req,res) =>{
    let {id}=req.params;
    const listing = await Listing.findByIdAndUpdate(id,req.body.listing,{ runValidators: true });

    if(typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image={url,filename};
        await listing.save();
    }

    if (!listing) {
        req.flash("error", "Listing Not Found");
        return res.redirect("/listings");
    }
    req.flash("success", "Listing Updated Successfully!");
    res.redirect(`/listings/${id}`);

};

//delete route to delete a listing
module.exports.deleteListing = async (req, res) => {
    let {id} =req.params;
    let deletedlisting = await Listing.findByIdAndDelete(id);

    if (!deletedlisting) {
        req.flash("error", "Listing Not Found");
        return res.redirect("/listings");
    }

    req.flash("success", "Listing Deleted Successfully!");
    return res.redirect("/listings");
};