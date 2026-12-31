const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const Usercontrollers = require("../controllers/user.js");

//signup routes
router.get("/signup", Usercontrollers.rendersignupForm);
router.post("/signup", wrapAsync(Usercontrollers.signup));

//login routes
router.get("/login", Usercontrollers.renderloginForm);
router.post("/login",saveRedirectUrl,passport.authenticate("local", {failureRedirect: '/login', failureFlash: true}),wrapAsync(Usercontrollers.login));

//logout route
router.get("/logout",Usercontrollers.logout);

module.exports = router;