require("dotenv").config()
const express = require("express")
const app = express()
const PORT = process.env.PORT || 4000
const db = require("./config/db")
const userRoutes = require("./Routes/databaseroutes")

db.query("SELECT * FROM users" , (err,result) =>{
    if(err){
        console.log(err)
        return
    }
    console.log("DataBase :",result.rows)
})

app.use(express.json())
app.use("/" , userRoutes)
app.listen(PORT , () =>{
    console.log(`Server running on port ${PORT}`)
})