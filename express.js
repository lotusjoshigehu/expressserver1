const express=require('express')

const app=express()

app.use((req,res,next)=>
{
    console.log("i am middleware 1")
    next()
})

app.use((req,res,next)=>
{
    console.log("i am middleware 2")
    res.send(`<h1>Express Server</h1>`)
})

app.listen(4000,()=>
{
    console.log("server is running")
})