const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const Usercontrollers = require("../controllers/user.js");

//signup routes
router.route("/signup")
    .get(Usercontrollers.rendersignupForm)
    .post(wrapAsync(Usercontrollers.signup));

//login routes
router.route("/login")
    .get(Usercontrollers.renderloginForm)
    .post(saveRedirectUrl, passport.authenticate("local", {failureRedirect: '/login', failureFlash: true}), wrapAsync(Usercontrollers.login));

//logout route
router.get("/logout", Usercontrollers.logout);

module.exports = router;