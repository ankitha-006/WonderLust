const Listing=require("../model/listing.js");
const Review=require("../model/reviews.js");
module.exports.createReview=async(req,res)=>{
 let listing=await Listing.findById(req.params.id);
 //creating new review
 console.log(req.body);
 let newreview=new Review(req.body.review);
 newreview.author=req.user._id;
 listing.reviews.push(newreview);
 await newreview.save();
 await listing.save();
  req.flash("success","New Review Created");
res.redirect(`/listing/${req.params.id}`);
}
module.exports.destroyReviews=async(req,res)=>{
    let{id,reviewId}=req.params;
    //to delete from listing  reviewarray
    await Listing.findByIdAndUpdate(id,{$pull:{reviews: reviewId}});
    //delete from reviews collection
    await Review.findByIdAndDelete(reviewId);
     req.flash("success","Review Deleted");
    res.redirect(`/listing/${id}`)
}
