const adminMiddleware=(req,res,next)=>{
    try{
        if(req.user && req.user.role==="admin"){
            next()
        }else{
            return res.status(403).json({
                msg:"Admin user only"
            })
        }
    }catch(error){
        return res.status(401).json({
            msg:error.message
        })
    }
}
module.exports=adminMiddleware