const express = require("express");
const {protect }=require("../middlewere/Authmiddlewere")
const upload=require("../middlewere/Uploadmiddlewere")

const {
  registereduser,
  loginuser,
  getuserinfo,
} = require("../controllers/authcontroller");

const router = express.Router();

router.post("/register", registereduser);
router.post("/login", loginuser);
router.get("/getuser", protect, getuserinfo);
router.post("/upload-image",upload.single("image"),(req,res)=>{
  if(!req.file){
    return res.status(400).json({message:"no file uploaded"})
  }

  const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${
  req.file.filename
}`;
res.status(200).json({ imageUrl });


})

module.exports = router;
