const router=require('express').Router()
const List=require('../models/List')
const verify=require('../verifyToken')
const Room=require('../models/Room')
const mongoose=require('mongoose')
//   Get All 
router.get("/",async(req,res)=>{

      try {
      const movies= await Room.find()
          res.status(200).json(movies)
      } catch (error) { 
          res.status(500).json(error)
          console.log(error)
      }
})
// Get Single
router.post("/getbyid/",async(req,res)=>{
    const id = mongoose.Types.ObjectId(req.body.id);
    try {
            const updatedMovie=await Room.findById({_id:id})
            res.json(updatedMovie)
        } catch (error) { 
            res.status(500).json(error)
            console.log(error)
        }

   }
)
 module.exports=router