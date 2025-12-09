const express=require("express")
const {protect}=require("../middlewere/Authmiddlewere")
const {getdashboarddata}=require("../controllers/dashboardcontroller")

const router=express.Router()
router.get("/",protect,getdashboarddata)

module.exports=router