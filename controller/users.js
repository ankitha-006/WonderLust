const User= require("../model/user.js");
module.exports.renderSignUp=(req,res)=>{
    res.render("Users/signupform.ejs")
}
module.exports.SignUp=async(req,res)=>{
    try{
    let {username,email,password}=req.body;
    const newUser=new User({email,username});
    const regUser=await User.register(newUser,password);
    req.login(regUser,(err)=>{
        if(err)
        {
            return next(err);
        }
            req.flash("success","Welcome To wonderLust");
    res.redirect("/listing");
    })

    }
    catch(e)
    {
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}
module.exports.renderLogin=(req,res)=>{
    res.render("Users/login.ejs");
}
module.exports.login=async(req,res)=>{
    //after this req.sessionurl gets deleted from passport
    req.flash("success","welcome to WonderLust! You are logged in")
    let redirectUrl=res.locals.redirectUrl ||"/listing";
    res.redirect(redirectUrl)

}
module.exports.logout=(req,res)=>{
    req.logOut((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","you are logged out now");
        res.redirect("/listing");
        })
}