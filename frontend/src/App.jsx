import { useState } from 'react'

import './App.css'
import Sidebar from './Sidebar'
import Chatwindow from "./Chatwindow"
import { Mycontext } from './Mycontext'
import {v4 as uuidv4} from "uuid";
function App() {
  const [count, setCount] = useState(0)
  const [prompt,setprompt]=useState("");
  const [reply,setreply]=useState(null);
  const [id,setId]=useState(uuidv4());
  const [prevchat,setprevchat]=useState([]);
 const [newchat,setnewchat]=useState(true);

  const providervalue={prompt,setprompt,reply,setreply,id,setId,prevchat,setprevchat,newchat,setnewchat};

  return (
    <div className='app'>
      <Mycontext.Provider value={providervalue}>
        <Sidebar/>
         <Chatwindow/>    
      </Mycontext.Provider>

       
    </div>
  )
}

export default App
