const ExpressError = require("./utils/ExpressError.js");
const listingschema = require("./schema.js");
const reviewschema = require("./schema.js").reviewschema;
const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
// Listing validation middleware
module.exports.validateListing = (req, res, next) => {
    let { error } = listingschema.validate(req.body);

    if (error) {
        let errMsg = error.details.map(el => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// Review validation middleware
module.exports.validateReview = (req, res, next) => {
    let { error } = reviewschema.validate(req.body);

    if (error) {
        let errMsg = error.details.map(el => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// Authentication middleware
module.exports.isLoggedIn = (req,res,next) =>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You must be logged in first!");
        return res.redirect("/login");
    }
    next();
}
// to save the session url to redirect after login
module.exports.saveRedirectUrl = (req,res,next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};
// Authorization middleware to check you are allowed to edit or delete the listing or not
module.exports.isOwner = async (req,res,next) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currentUser._id)){
        req.flash("error","You do not have permission to do that!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}
// Authorization middleware to check you are allowed to  delete the review or not
module.exports.isReviewAuthor = async (req,res,next) => {
    let {id, reviewId} = req.params;
    const review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currentUser._id)){
        req.flash("error","You do not have permission to delete that review!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}   