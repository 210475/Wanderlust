const express=require("express");
const router=express.Router();
const User=require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport =require("passport");
const { saveRedirectUrl } = require("../middleware");


const userController=require("../Controllers/user");


router.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
});

router.post("/signup",userController.signup);


router.get("/login",(req,res)=>{
    res.render("users/login.ejs");
});

router.post("/login",
    saveRedirectUrl,
    passport.authenticate("local",{
        failureRedirect:'/users/login',
        failureFlash:true}),async(req,res)=>{
        req.flash("success","Welcome to Wonderlust!");
        let redirectUrl=res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
});

router.get("/logout",(req,res,next)=>{
    req.logout((err)=>{
       if(err){
        return next(err);
       }
       req.flash("Success","you are logged out");
       res.redirect("/listings");
    });
});




module.exports=router;