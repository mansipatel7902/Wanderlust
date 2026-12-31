const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

//review route to add a review to a listing 
module.exports.createReview = async (req, res) => {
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
};

//review route to delete a review from a listing
module.exports.deleteReview = async (req, res) => {
    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review deleted Successfully!");
    res.redirect(`/listings/${id}`);
};