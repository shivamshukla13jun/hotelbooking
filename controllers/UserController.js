const User = require("../models/User");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const { sendResponse } = require("../utils/dataHandler");
const { passwordEncrypter, passwordDEcrypter } = require("../utils/passwordEncrypter");
const { errorHandler } = require("../utils/errorHandler");
module.exports = {
  Register: async (req, res) => {
    const user = await User.findOne({ email: req.body.email });
    if (user) {
      console.log(req.body.password);
      return  errorHandler(res,403, `Hi ${req.body.email} is already exist`)
    }
    if (!user) {
      var encrypted = await passwordEncrypter(req.body.password)
      const user = await User.create({
        email: req.body.email,
        password: encrypted,
        name: req.body.name,
      });
      const token = jwt.sign(
        { id: user._id, isAdmin: user.isAdmin, password: user.password },
        process.env.JWT_SECRET || "shivam323131",
        { expiresIn: "1d" }
      );
      const data = {
            email: user.email,
            id: user._id,
            isAdmin: user.isAdmin,
            password: user.password,
      };
      return sendResponse(res,200,"success",data)
    }
  },
  Login: async (req, res) => {
    try {
      const user = await User.findOne({ email: req.body.email });
      if (!user) {
        return  errorHandler(res,401, `Hi ${req.body.email} Please Enter Valid Username and Password`)
      }
      const OriginalPassword=await passwordDEcrypter(user.password)
      console.log("or",OriginalPassword)
      if (OriginalPassword != req.body.password) {
       return  errorHandler(res,401, `Hi ${req.body.email} Please Enter Valid Username and Password`)
      } else {
        // Create token
        const token = jwt.sign(
          {
            email: user.email,
            id: user._id,
            isAdmin: user.isAdmin,
            password: user.password,
          },
          process.env.JWT_SECRET || "shivam323131",
          { expiresIn: "1m" }
        );
        const data = {
          name: user.name,
          email: user.email,
          accessToken: token,
          id: user._id,
        };

        sendResponse(res, 200, "login successfully", data);
      }
    } catch (error) {
      return res.status(500).send(error);
    }
  },
};
