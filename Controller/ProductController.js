const ProductModel = require("../models/ProductSchema");


exports.addProduct=async(req,res)=>{
    try {
        let{ photoUrl,productName,price,Category}=req.body

        let newProduct= new ProductModel({photoUrl,productName,price,Category})
        await newProduct.save()
        res.status(201).json({message:`sucessfull added`,newProduct})
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message:`something went wrong in server`})
    }
}