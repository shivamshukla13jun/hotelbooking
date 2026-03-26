var express = require('express');
var app=express();
var ejs=require('ejs');
const router=require('express').Router()
const authRoute=require('./routes/auth')
const userRoute=require('./routes/users')
const movieRoute=require('./routes/movies')
const listRoute=require('./routes/lists')
const roomsRoute=require('./routes/rooms')
const bookingRoute=require('./routes/booking')
var path=require('path')
require('dotenv').config();
require('./utils/db');
const cors = require('cors');
app.use(cors())
// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'uploads')));
app.use('/uploads',express.static('uploads'))
app.use('/api/auth',authRoute)
app.use('/api/users',userRoute)
app.use('/api/movie',movieRoute)
app.use('/api/list',listRoute)
app.use('/api/rooms',roomsRoute)
app.use('/api/bookings',bookingRoute)
app.get("/",(req,res)=>{
    res.send("welcome to the express app!");
})
const Port=process.env.PORT || 4000
const server=require('http').createServer(app)
server.listen(Port,()=>{
    console.log(`server is running on`, Port)
})
