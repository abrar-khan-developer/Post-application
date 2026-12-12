const mongoose = require('mongoose')

let mongu_url = process.env.MongoDb_Url

async function connectDb(){
    await mongoose.connect(mongu_url)

    console.log("DataBase Connected")
}

module.exports = connectDb