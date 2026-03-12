const mongoose= require (`mongoose`)

const productSchema=mongoose.Schema({
    photoUrl:{
        type:String,
        required:true

    },
    productName:{
         type:String,
        required:true
    },
    price:{
         type:String,
        required:true
    },
    Category:{
         type:String,
        required:true
    }
})

const ProductModel= mongoose.model("products",productSchema)

module.exports=ProductModel