require(`dotenv`).config()

const express = require(`express`)
const cors= require(`cors`)
const router= require(`./router`)

require(`./dbConfig`)
const server= new express()

server.use(cors)
server.use(express.json())
server.use(router)

const port=3000||process.env.port

server.listen(port,()=>{
    console.log(`server is listening ${port}` )
})
