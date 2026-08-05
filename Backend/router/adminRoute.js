const express=require("express")
const authMiddleware = require("../middleware/authMiddleware")
const { getAllUser, updateUser, deleteUser } = require("../controller/adminController")
const adminMiddleware = require("../middleware/adminMiddleware")

const router=express.Router()

router.get("/users",authMiddleware,adminMiddleware,getAllUser)
router.put("/user/:id",authMiddleware,adminMiddleware,updateUser)
router.delete("/user/:id",authMiddleware,adminMiddleware,deleteUser)

module.exports=router