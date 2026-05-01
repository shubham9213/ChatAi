import { useEffect,useState } from "react";
import "./Chat.css";
import { Mycontext } from "./Mycontext";
import { useContext } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighLight from"rehype-highlight";
import "highlight.js/styles/github-dark.css";




export default function Chat(){
    const {prevchat,newchat,reply}=useContext(Mycontext);

    const [latestreply,setlatestreply]=useState(null);
   

    useEffect(()=>{
        if(!prevchat.length){
            return;
        }
        if(reply==null){
            setlatestreply(null);
            return;
        }
        const content=reply.split("");
        let idx=0;
        let cont=setInterval(() => {
            setlatestreply(content.slice(0,idx+1).join(" "));
            idx++;
            if(idx>=content.length){
                clearInterval(cont);
            }
        },40);
        return ()=>clearInterval(cont);


    },[reply,prevchat])
  
    return (
        <>
        {newchat&&<h1>Welcome to our AI website</h1>}

            <div className="chats">
                {prevchat?.slice(0,-1).map((chat, index) => (
                    <div className={chat.role === "user" ? "userdiv" : "gptdiv"} key={index}>
                        {chat.role === "user" ? (
                            <p className="usermessage">{chat.content}</p>
                        ) : (
                            <ReactMarkdown rehypePlugins={[rehypeHighLight]}>{chat.content}</ReactMarkdown>
                        )}
                    </div>
                ))}

                {
                    prevchat.length>0 && latestreply!=null && <div className="gptdiv" key="newtyping">
                        <ReactMarkdown rehypePlugins={[rehypeHighLight]}>{latestreply}</ReactMarkdown>

                    </div>
                }
                {
                    prevchat.length>0 && latestreply===null && <div className="gptdiv" key="nontyping">
                        <ReactMarkdown rehypePlugins={[rehypeHighLight]}>{prevchat[prevchat.length-1].content}</ReactMarkdown>

                    </div>
                }
        </div>
        </>
    )
}