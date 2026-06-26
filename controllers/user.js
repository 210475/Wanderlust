const User=require("../models/user");


module.exports.signup=async(req,res,next) => {
   try{
    let {username,email,password}=req.body;
    console.log(req.body);
  const newUser=new User({email,username});
  const registeredUser=await User.register(newUser, password);
   console.log("user savedr:",registeredUser);
   req.login(registeredUser,(err)=>{
    if(err){
        console.log(err);
    }
    req.flash("success","Welcome to Wanderlust!");
  res.redirect("/listings");
   });
  
   }
   catch(e){
    console.log("signup error:",e);
    req.flash("error",e.message);
    res.redirect("/users/signup");
   }
};