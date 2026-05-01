import React from "react";
import "./Chatwindow.css";
import {ScaleLoader} from "react-spinners"
import Chat from "./Chat";  

import { Mycontext } from "./Mycontext";
import { useContext } from "react";
import { useState,useEffect } from "react";
export default function Chatwindow()
{
    const {prompt,setprompt,reply,setreply,id,setId,prevchat,setprevchat}=useContext(Mycontext);
    const [loader,setloader]=useState(false);
    
    useEffect(()=>{
        if(prompt &&reply)
 {
    setprevchat((prev)=>{
        return [...prev,{role:"user",content:prompt},{role:"assistant",content:reply}]
    })
 }
  setprompt("")
   },[reply])


    const getreply=async()=>{
        setloader(true)
        try{
            const option={
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    msg:prompt,
                    id:id
                })
            }
            const result=await fetch("http://localhost:5000/chat",option);
            const data=await result.json();
            console.log(data.reply);
            setreply(data.reply);
           
            setloader(false)
        }catch(e){
            console.log(e);
            setloader(false)

        }
    }
    const [isopen,setisopen]=useState(false);

    const click=()=>{
        setisopen(!isopen);
    }

    return (
        <div className="chatwindow">
            <div className="navbar">
                <span>ChatAi <i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv" onClick={click}>
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>
            {isopen && 
            <div className="dropDown">
                    <div className="dropDownItem"><i className="fa-solid fa-gear"></i> Settings</div>
                    <div className="dropDownItem"><i className="fa-solid fa-cloud-arrow-up"></i> Upgrade plan</div>
                    <div className="dropDownItem"><i className="fa-solid fa-arrow-right-from-bracket"></i> Log out</div>
            </div>}

            <Chat/>

            <ScaleLoader color="#fff" loading={loader}></ScaleLoader>

              <div className="chatInput">
                <div className="inputBox">
                    <input placeholder="Ask anything"
                       
                        onChange={(e) => setprompt(e.target.value)}
                        value={prompt}
                        onKeyDown={(e)=>e.key==='Enter'?getreply():''}
                       
                    >
                           
                    </input>
                    <div id="submit" onClick={getreply}><i className="fa-solid fa-paper-plane"></i></div>
                </div>
                <p className="info">
                    SigmaGPT can make mistakes. Check important info. See Cookie Preferences.
                </p>
            </div>
        </div>
    )
}