const express = require("express");
const router = express.Router();

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isOwner,isLoggedIn, validateListing } = require("../middleware.js");
const Listingcontrollers = require("../controllers/listing.js");

//index route to show all listings
router.get("/",wrapAsync(Listingcontrollers.index));

//create route to create a new listing
router.get("/new", isLoggedIn,wrapAsync(Listingcontrollers.renderNewListingform));

//show route to show a single listing
router.get("/:id", wrapAsync(Listingcontrollers.showListing));

// POST route to create a new listing
router.post("/", isLoggedIn, validateListing, wrapAsync(Listingcontrollers.createListing));

//edit route to edit a listing
router.get("/:id/edit", isLoggedIn,isOwner,wrapAsync(Listingcontrollers.renderEditListingform));

//update route to update a listing
router.put("/:id",isLoggedIn,isOwner,validateListing,wrapAsync(Listingcontrollers.updateListing));

//delete route for delete listing
router.delete("/:id", isLoggedIn,isOwner,wrapAsync(Listingcontrollers.deleteListing));

module.exports = router;