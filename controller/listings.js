
const Listing=require("../model/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });
module.exports.index=async(req,res)=>{
    const {q}=req.query;
    let alllistings;
    if (q&&q.trim !=="")
    {
        alllistings=await Listing.find({
            $or:[
                {
                    title:{$regex:q,$options:"i"}
                },
                {location:{$regex:q,$options:"i"}},
                {
                    country:{$regex:q,$options:"i"}
                },
            ],
        })
    }
    else{
        alllistings=await Listing.find({});
    }
    res.render("listings/index.ejs",{alllistings});
    // const alllistings=await Listing.find({});
    // res.render("listings/index.ejs",{alllistings})
}
module.exports.renderNewForm=(req,res)=>{

        res.render("listings/new.ejs")
}
module.exports.showListing=async(req,res)=>{
    let {id}=req.params;
   const listing= await Listing.findById(id).populate({path:"reviews"
    ,populate:{path:"author"}
   
   }
   )  .populate("owner");
   
    if(!listing)
    {
        req.flash("error","Listing you requested for is not Available");
        return res.redirect("/listing");
    }
   res.render("listings/show.ejs",{listing})
}
module.exports.createListing=async(req,res,next)=>{
   let coordinate= await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1
})
 .send();


 let url=req.file.path;
 let filename=req.file.filename;
 console.log(url,"..",filename);
    const newl=  new Listing(req.body.listing);
    newl.owner=req.user._id;//stores current user id
    newl.image={url,filename};
    newl.geometry=coordinate.body.features[0].geometry;
    let savedlisting=await newl.save();
    console.log(savedlisting);
    req.flash("success","New Listing Created");
    res.redirect("/listing");
}
module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);
     if(!listing)
    {
        req.flash("error","Listing you requested for is not Available");
        return res.redirect("/listing");
    }
   let org=listing.image.url;
   org=org.replace("/upload","/upload/w_250")
    res.render("listings/edit.ejs",{listing,org});
}
module.exports.updateListing=async(req,res)=>{
    
     let {id}=req.params;
     let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing})
     if(typeof req.file!=="undefined")
     {
      let url=req.file.path;
      let filename=req.file.filename;
      listing.image={url,filename};
      await listing.save()
     }
      req.flash("success","Updated Listing ");
    res.redirect(`/listing/${id}`);
    }
    module.exports.destroyListing=async(req,res)=>{
      let {id}=req.params;
      let dellist=await Listing.findByIdAndDelete(id);
      console.log(dellist);
       req.flash("success","Listing Deleted");
      res.redirect("/listing");

}