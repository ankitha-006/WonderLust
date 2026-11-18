const express=require("express");
const router=express.Router();

const wrapAsync= require("../../util/wrapAsync.js");
const User=require("../user.js")
const passport=require("passport")
const {saveRedirectUrl}=require("../../middleware.js");
const userController=require("../../controller/users.js");
router
.route("/signup")
.get(userController.renderSignUp)
.post(wrapAsync(userController.SignUp));
router
.route("/login")
.get(userController.renderLogin)
.post(saveRedirectUrl,passport.authenticate("local",{failureRedirect:'/login',failureFlash:true}),userController.login)
//logout
router.get("/logout",userController.logout)
module.exports=router;
