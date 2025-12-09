const express=require("express")
const{addincome,getallincome,deleteincome,downloadincomeexcel}=require("../controllers/incomecontroller")
const {protect}=require("../middlewere/Authmiddlewere")

const router=express.Router()
router.post("/add",protect,addincome)
router.get("/get",protect,getallincome)
router.get("/downloadexcel",protect,downloadincomeexcel)
router.delete("/:id",protect,deleteincome)

module.exports=router
