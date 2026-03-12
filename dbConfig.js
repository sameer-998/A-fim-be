const mongoose = require(`mongoose`)

mongoose.connect(process.env.connectionString).then(()=>{
    console.log(`sucessFully connected to mongoDb` )
}).catch((err)=>{
    console.log(err)
})