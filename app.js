if(process.env.NODE_ENV!="production")
{require('dotenv').config();
}
// console.log(process.env);


const express=require("express");
const app=express();
const path= require("path")
const mongoose= require("mongoose");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const ExpressError=require("./util/ExpressError.js");
const session=require("express-session");
const MongoStore=require('connect-mongo').default;
const signupRouter=require("./model/Router/signup.js") 
const listingsRouter=require("./model/Router/listings.js");
const reviewRouter=require("./model/Router/review.js");
const flash= require("connect-flash");
const passport= require("passport");
const LocalStrategy=require("passport-local");
const User=require("./model/user.js");
const dbURL=process.env.ATLASDB_URL;

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
// main().catch(err => console.log(err));
app.use(express.urlencoded({extended:true}));
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

const store=MongoStore.create({
    mongoUrl:dbURL,
    // for encription we use crypto
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24*3600,
});
store.on("error",()=>{
    console.log("Error in mongo session",err);
})
const sessionOption={
    store:store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxage:7*24*60*60*1000,
        httpOnly:true
    }
}



app.use(session(sessionOption))
app.use(flash());
app.use(passport.initialize());
app.use(passport.session())
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
 async function main() {
     console.log("Connection attempt")
   await  mongoose.connect(dbURL)
  

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
 }
   

  
 main()
  .then(()=>{
    console.log("Connection successful")
})
.catch((err)=>{
    console.error(err)
})



//success and error middle ware
app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
})



//root route
// app.get("/",(req,res)=>{
//     res.send("Working");
// })

//Demo user
// app.get("/demouser",async(req,res)=>{
//     let fakeUser=new User({
//         email:"student@gmail.com",
//         username:"delta-student"
//     });
//   let regUser= await  User.register(fakeUser,"helloworld");
//   res.send(regUser);
// })
 app.use("/",signupRouter);
app.use("/listing",listingsRouter);

app.use("/listing/:id/reviews",reviewRouter);
//match with all incoming request
app.use((req,res,next)=>{
    next(new ExpressError(404,"Page Not Found"));
})
app.use((err,req,res,next)=>{
    let{status=505,message="Something went wrong"}=err;
    res.status(status).render("error.ejs",{err});
})
app.listen(8080,()=>{
    console.log(`Listening to port=${8080}`);
})