const Listing = require("../models/listing.js");
const User = require("../models/user.js");

//signup route to render the signup form
module.exports.rendersignupForm = (req, res) => {
    res.render("users/signup.ejs");
};
//signup route to handle the signup process
module.exports.signup = async (req, res) => {
    try{
        let {username, email, password} = req.body;
        let newUser = new User({username, email});
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser);
        req.login(registeredUser, err => {
            if(err) {
                return next(err);
            }   
            req.flash("success", "Successfully Signed Up! Welcome to Wanderlust");
            res.redirect("/listings");
        });
    }
    catch(e){
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};
//login route to render the login form
module.exports.renderloginForm = (req, res) => {
    res.render("users/login.ejs");
};
//login route to handle the login process
module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back to Wanderlust!");
    res.redirect(res.locals.redirectUrl || "/listings");
}

//logout route to handle the logout process
module.exports.logout =  (req, res,next) => {
    req.logout((err) => {
        if (err) {
            next(err);
        }
        req.flash("success", "Successfully Logged Out!");
        res.redirect("/listings");
    });
};