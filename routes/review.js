const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync.js");

const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

const {isLoggedIn, validateReview,isReviewAuthor } = require("../middleware.js");

//reviews
//review route to add a review to a listing post route
router.post("/",isLoggedIn, validateReview, wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);
     if (!listing) {
        req.flash("error", "Listing Not Found");
        return res.redirect("/listings");
    }  
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    req.flash("success", "Review added Successfully!");
    res.redirect(`/listings/${listing._id}`);
}));
//review route to delete a review from a listing
router.delete("/:reviewId", isLoggedIn,isReviewAuthor,wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review deleted Successfully!");
    res.redirect(`/listings/${id}`);
}));
module.exports = router;