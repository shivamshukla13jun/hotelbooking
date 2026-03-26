const cloudinary = require("cloudinary").v2;
const fs=require('fs')
// Cloudinary configuration
cloudinary.config({ 
  cloud_name: 'dawvdbbcd', 
  api_key: '545125445112712', 
  api_secret: 'CgLGEuBcyUyXy8u2u571flahh10' 
});

async function uploadToCloudinary(locaFilePath) {
try {
  const res=await cloudinary.uploader
  .upload(locaFilePath)
  return {url:res.url,id:res.public_id};
} catch (error) {
  console.error(error);
}
}

module.exports=uploadToCloudinary