const router=require('express').Router()
const List=require('../models/List')
const verify=require('../verifyToken')
const Booking=require('../models/Booking')
const Room=require('../models/Room')
const { sendResponse } = require('../utils/dataHandler')
const { errorHandler } = require('../utils/errorHandler')
//   Get All 
router.get("/",async(req,res)=>{

      try {
      const movies= await Booking.find()
          res.status(200).json(movies)
      } catch (error) { 
          res.status(500).json(error)
          console.log(error)
      }
})
// Get Single
router.post("/bookingroom",async(req,res)=>{
   const { room,
            userid,
            fromdate,
            todate,
            totalamount,
            totaldays}=req.body
    try {
             
           let exist=await Booking.findOne({})
            const booking=await Booking.create({
                room:room.name,
                roomid:room._id,
                userid,
                fromdate,
                todate,
                totalamount,
                totaldays,
                transactionid:"1234"
            })
            const temproom=await Room.findById({_id:room._id})
            console.log(temproom)
            temproom.currentbookings.push({
                bookingid:booking._id,
                fromdate,
                todate,
                userid,
                status:booking.status
            })
            await temproom.save()
            res.json({message:"suusessfully booked"})
        } catch (error) { 
            res.status(500).json(error)
            console.log(error)
        }

   }
)
router.post("/getbookinguserid",async(req,res)=>{
    try {
        const {userid}=req.body
        const bookings=await Booking.find({userid})
        return sendResponse(res,200,"Fetch data",bookings)
    } catch (error) {
        console.log(error)
        return errorHandler(res)
    }
})
router.post("/cancel",async(req,res)=>{
    try {
        const {bookingid,roomid}=req.body
        console.log(bookingid,roomid)
        const bookingitem=await Booking.findOne({_id:bookingid}).exec()
        bookingitem.status="cancelled"
        await bookingitem.save()
        const room=await Room.findOne({_id:roomid}).exec()
        console.log({room})
        const bookings=room.currentbookings
        const temp=bookings.filter((booking=>{
            booking.bookingid.toString()!==bookingid
        }))
        room.currentbookings=temp
        await room.save()
         
        return sendResponse(res,200,"Fetch data","cancelled success")
    } catch (error) {
        console.log(error)
        return errorHandler(res)
    }
})
router.get("/getallbookings",async(req,res)=>{
    try {
        const bookings=await Booking.find()
        return sendResponse(res,200,"Fetch data",bookings)
    } catch (error) {
        console.log(error)
        return errorHandler(res)
    }
})
 module.exports=router