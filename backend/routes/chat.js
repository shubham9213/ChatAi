import express from "express";

const router = express.Router();

import Thread from "../model/Thread.js";

router.post("/test",async(req,resp)=>{
    try{
        const data=new Thread({threadid:"123",title:"wsedrf"});
        await data.save();
        resp.send("sucess")
    }
    catch(e){
        console.log(e);
    }

});
router.get("/thread",async(req,resp)=>{
    try{
        const thread=await Thread.find({}).sort({updatedAt:-1});
    resp.json(thread);
    }
    catch(e){
        console.log(e);
        resp.status(500).json({error:"failed"});
    }
});


router.delete("/thread/:id",async(req,resp)=>{
    const {id}=req.params;
    try{
        let data=await Thread.findOneAndDelete({threadid:id});
        if(!data){
           return resp.status(404).json({error:"not found"});
        }
        resp.status(200).json({success:"deleted"})
    }catch(e){
        console.log(e);
        resp.status(500).json({error:"failed"});
    }
});

router.get("/thread/:id",async(req,resp)=>{
    const {id}=req.params;
    try{
        let data=await Thread.findOne({threadid:id});
        if(!data){
           return resp.status(404).json({error:"not found"});
        }
        resp.json(data)
    }catch(e){
        console.log(e);
        resp.status(500).json({error:"failed"});
    }
});

router.post("/chat",async(req,resp)=>{
    let {id,msg}=req.body;
       if(!id || !msg){
      return resp.status(400).json({error:"give proprer dtaa"})
    }
    try{
    let thread = await Thread.findOne({ threadid: id });
    
    if(!thread){
        thread=new Thread({threadid:id,title:msg,message:[{role:"user",content:msg}]
        
        })
       

    }
    else{
        thread.message.push({role:"user",content:msg})
    }

    const data = "Hello! This is a test response. You asked: " + msg;
    thread.message.push({role:"assistant",content:data});
    thread.updatedAt=new Date();

     await thread.save();
     resp.json({reply:data});

}catch(e){
    console.log(e)
    resp.status(500).json({error:"something wrong"});
}
})
export default router;
