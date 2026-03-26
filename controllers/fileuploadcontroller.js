const fs = require('fs');
const path = require('path');
const uploadToCloudinary = require('../middlewares/upload');
module.exports={Fileuploader: async function (req, res) {
    if (!req.files || Object.keys(req.files).length === 0) {
      return res.status(400).send('No files were uploaded.');
    } else {
      let sampleFile = req.files.sampleFile;
      let count = sampleFile.length-1
      if (sampleFile.length > 1) {
         let filepath=new Array()
        for (let i = 0; i < sampleFile.length; i++) {
          let files = sampleFile[i];
          let fileextension = path.extname(files.name);
          if (fileextension) {
            let ext = fileextension.toLowerCase()
            if (ext == '.png' || ext == '.jpg' || ext == '.jpeg' || ext == '.gif' || ext == '.webp') {
              const imageType = files.mimetype.replace('image/', '.')
              const imagePath = files.tempFilePath + imageType
              fs.renameSync(files.tempFilePath, imagePath)
              filepath.push(imagePath)
            }else{
              console.log('File type not supported')
              return res.status(400).send('File type not supported.')
            }
          }
  
        }
        const a=filepath.toString().split(',')
        let uploadedresponse=[]
        for(let i=0; i<a.length; i++){
          
           uploadToCloudinary(a[i]).then((result) => {
            uploadedresponse.push(result)
            console.log({count})
            console.log({upload:uploadedresponse.length-1})
            if(count==uploadedresponse.length-1)
             return res.status(200).send(uploadedresponse)
             fs.unlinkSync(a[i])
           });
        }
         
        
      } else {
        let singlefileextension = path.extname(sampleFile.name);
        if (singlefileextension) {
          let ext = singlefileextension.toLowerCase()
          if (ext == '.png' || ext == '.jpg' || ext == '.jpeg' || ext == '.gif' || ext == '.webp') {
            const imageType = sampleFile.mimetype.replace('image/', '.')
            const imagePath = sampleFile.tempFilePath + imageType
            fs.renameSync(sampleFile.tempFilePath, imagePath)
            await uploadToCloudinary(imagePath).then((result) => {
               console.log(result) 
               return  res.status(200).send(result)
              });
          }else{
            console.log('File type not supported')
            return res.status(400).send('File type not supported.')
          }
        }
      }
    }
  }
}