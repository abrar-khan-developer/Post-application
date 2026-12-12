const express = require('express')
const postModel = require('./models/post_model')
const multer = require('multer')
const uploadFile = require('./services/storage.service')
const cors = require('cors')

require('dotenv').config();

const app = express() // instance create
app.use(express.json())
app.use(cors())

const upload = multer({ storage : multer.memoryStorage()})

app.post("/create-post", upload.single('image'), async (req , res) => {
    // console.log(req.body)
    // console.log(req.file)

    const result = await  uploadFile(req.file.buffer)

    const post = await postModel.create({
        image : result.url,
        caption : req.body.caption
    })
    

    res.status(201).json({
        message : "post created successfully",
        result : post
    })
})

app.get("/posts", async (req , res) => {
    const post = await postModel.find()

    return res.status(200).json({
        message : "post fetch successfully",
        post
    })
})

module.exports = app