const mongoose= require("mongoose");
const initData=require("./data.js");
const Listing=require("../model/listing.js");
main().catch(err => console.log(err));

async function main() {
  // await mongoose.connect('mongodb://127.0.0.1:27017/wonderlust');
     await mongoose.connect ('mongodb://ankithaashetty2_db_user:2Ef7uVeU5YeEWvbF@ac-axkcmxh-shard-00-00.l7edphl.mongodb.net:27017,ac-axkcmxh-shard-00-01.l7edphl.mongodb.net:27017,ac-axkcmxh-shard-00-02.l7edphl.mongodb.net:27017/?ssl=true&replicaSet=atlas-go8eeo-shard-0&authSource=admin&appName=Cluster0610')
//  await  initDB();
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
const initDB= async()=>{
    await Listing.deleteMany({});
     initData.data=initData.data.map((obj) =>({...obj,owner:'69be75d7f1b3cae4bbca3ca9'}))
     console.log(initData.data[0]);
    await Listing.insertMany(initData.data);

   console.log("data initialized");
}
initDB();
