const express=require("express");
const wrapAsync=require("../utils/wrapAsync.js");
const router=express.Router();
const {listingSchema,reviewSchema}=require("../schema.js");
const ExpressError=require("../utils/ExpressError.js");
const Listing=require("../models/listing.js");
const {isLoggedIn , isOwner}=require("../middleware.js");
const listingController=require("../controllers/listing.js");
const multer  = require('multer');
const {storage}=require("../cloudConfig.js");
const upload = multer({ storage: storage });




// router.route("/").get(wrapAsync(listingController.index))     //index route
// .post(isLoggedIn,validateListing,wrapAsync(listingController.createListing));  //create route




const validateListing=(req,res,next)=>{
let {error}= listingSchema.validate(req.body);
   
    if(error){
        let errmsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400, errmsg);
    }else{
        next();
    }
}



//index route
router.get("/",wrapAsync(listingController.index));

    //new route
    router.get("/new",isLoggedIn,listingController.renderNewForm);

    //show route
    router.get("/:id",wrapAsync(listingController.ShowListing));


    //create Route
    router.post("/",validateListing,isLoggedIn,upload.single('listing[image]'),wrapAsync(listingController.createListing));
   
    
    
    //edit route
    router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditListing));
    
    //update route
    router.put("/:id",isLoggedIn,isOwner,upload.single('listing[image]'),validateListing,wrapAsync(listingController.updateListing));
    
    
    //delete route
    router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.deleteListing));

    module.exports=router;


        


