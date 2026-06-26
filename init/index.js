const mongoose=require("mongoose");
const initdata=require("./data.js");
const Listing=require("../models/listing.js");
const initData=require("./Data.js");


const mongo_url="mongodb://127.0.0.1:27017/wanderlust";

main().then(()=>{
    console.log("connected to dbs");
})
.catch((err)=>{
    console.log(err);
})
async function main(){
    await mongoose.connect(mongo_url);
}


const initDB=async()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>(
        {...obj,owner:"6a314da046152caf13def7ca"}
    ));
    await Listing.insertMany(initData.data);
    console.log("data was initlization");
}

initDB();