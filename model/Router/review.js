const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync= require("../../util/wrapAsync.js");
const ExpressError=require("../../util/ExpressError.js");

const Listing=require("../../model/listing.js");
const Review=require("../../model/reviews.js");
const{validateReview,isLoggedIn, isRevAuthor}=require("../../middleware.js");
const reviewsController=require("../../controller/reviews.js")

//Reviews
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewsController.createReview));
//delete review route
router.delete("/:reviewId",isLoggedIn,isRevAuthor,wrapAsync(reviewsController.destroyReviews))
module.exports=router;