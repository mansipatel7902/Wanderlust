const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync.js");

const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

const {isLoggedIn, validateReview,isReviewAuthor } = require("../middleware.js");
const Reviewcontrollers = require("../controllers/review.js");

//review route to add a review to a listing post route
router.post("/",isLoggedIn, validateReview, wrapAsync(Reviewcontrollers.createReview));

//review route to delete a review from a listing
router.delete("/:reviewId", isLoggedIn,isReviewAuthor,wrapAsync(Reviewcontrollers.deleteReview));

module.exports = router;