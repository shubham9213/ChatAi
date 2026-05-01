import React from "react";
import "./Sidebar.css";
import { Mycontext } from "./Mycontext";
import { useContext,useState,useEffect } from "react";
import {v4 as uuidv4} from "uuid";

export default function Sidebar(){
    const [latest,setlatest]=useState([]);
     const {id,newchat,setnewchat,setprompt,setId,setreply,setprevchat}=useContext(Mycontext);


const getdata=async()=>{
    try{
        const resp=await fetch("http://localhost:5000/thread")
        const data=await resp.json();
      const filter=data.map((da)=>({ threadid:da.threadid,title:da.title}));

      setlatest(filter);

    }catch(e){
        console.log(e);
    }
}
const cnewchat=async()=>{
    setnewchat(true);
    setprompt("");
    setprevchat([]);
    setId(uuidv4());
    setreply(null)
}
    useEffect(()=>{
        getdata();
    },[id])
    const changethread=async(id)=>{
        try{
            const thread=await fetch(`http://localhost:5000/thread/${id}`);
            const data=await thread.json();
            setprevchat(data.message)
            setId(id);
            setnewchat(false)
            setreply(null);

        }catch(err){
            console.log(err);
        }
    }

    const deletethread=async(Id)=>{
        try{
          let resp=await fetch(`http://localhost:5000/thread/${Id}`,{method:"DELETE"})
          let data=await resp.json();

          setlatest(prev=>(prev.filter(thread=>(thread.threadid!==Id))));

          if(id===Id){
            cnewchat();
          }

        }catch(err){

        }
    }
    return (
        
        <section className="sidebar">
              <button onClick={cnewchat}>
                <img src="src/assets/blacklogo.png" alt="gpt logo" className="logo"></img>
                <span><i className="fa-solid fa-pen-to-square"></i></span>
            </button>
            

            <ul className="history">
                {latest?.map((thread,idx)=>{
                    return <li key={idx} onClick={(e)=>changethread(thread.threadid)}>
                        {thread.title}
                       <i className="fa-solid fa-trash delete-icon"
                          onClick={(e) =>{e.stopPropagation()
                             deletethread(thread.threadid)}}>
                    </i>
                </li>
                })}
            </ul>

            <div className="sign">
                <p>By shubham singh bhandari</p>

            </div>
        </section>
        
    )
}