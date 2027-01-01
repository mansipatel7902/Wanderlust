const express = require("express");
const router = express.Router();

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isOwner,isLoggedIn, validateListing } = require("../middleware.js");
const Listingcontrollers = require("../controllers/listing.js");

const multer = require("multer");
const {storage} = require("../cloudConfig.js");
    const upload = multer({ storage });

router.route("/")
    .get(wrapAsync(Listingcontrollers.index))   //index route to show all listings
    .post(isLoggedIn,upload.single("listing[image][url]"),(req, res, next) => {
            console.log("File received:", req.file);
            console.log("Form data:", req.body);
            next();
        },validateListing,wrapAsync(Listingcontrollers.createListing));    //create route to create a new listing

//create route to create a new listing
router.get("/new", isLoggedIn,wrapAsync(Listingcontrollers.renderNewListingform));

router.route("/:id")
    .get(wrapAsync(Listingcontrollers.showListing))    //show route to show a single listing
    .put(isLoggedIn, isOwner, upload.single("listing[image][url]"),validateListing, wrapAsync(Listingcontrollers.updateListing)) //update route to update a listing
    .delete(isLoggedIn, isOwner, wrapAsync(Listingcontrollers.deleteListing));  //delete route to delete a listing

//edit route to edit a listing
router.get("/:id/edit", isLoggedIn,isOwner,wrapAsync(Listingcontrollers.renderEditListingform));

module.exports = router;