const crypto = require("crypto-js");
require("dotenv").config();
const  passwordEncrypter= async(password)=>{
    var encrypted = crypto.AES.encrypt(
        password,
        process.env.SECRET_KEY
      ).toString();
      return encrypted;
}
const passwordDEcrypter=async(password)=>{
    var OriginalPassword = crypto.AES.decrypt(  password, process.env.SECRET_KEY).toString(crypto.enc.Utf8);
    return OriginalPassword
} 
module.exports={passwordEncrypter,passwordDEcrypter}