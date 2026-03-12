const express= require("express")
const { addProduct } = require("./Controller/ProductController")

const router= express.Router()

router.post(`/addProduct`,addProduct)

module.exports=router