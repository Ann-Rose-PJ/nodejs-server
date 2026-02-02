/*const http= require('http')


const server=http.createServer((req,res)=>{
   // res.end("this is from server  ")
   if(req.url=="/home"){
    res.end=("This is home page")
   }
   if(req.url=="/profile"){
    res.end=("This is profile page")
   }
})

server.listen(3000)*/


const express=require('express')

const app=express()

app.get('/', (req,res)=>{
    res.send("This is from express")
    
})
app.get('/home',(req,res)=>{
    res.send("Welcome to home page")
})
app.get('/profile',(req,res)=>{
    res.send("Welcome to profile secion")
})

app.listen(3000,()=>{
    console.log("The port is running at 3000")
})