const ExpressError = require("./utils/ExpressError.js");
const listingschema = require("./schema.js");
const reviewschema = require("./schema.js").reviewschema;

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
