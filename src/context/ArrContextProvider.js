import { createContext, use, useState } from "react"

const Arrcontext=createContext()

 const Arrcontextprovider=(data)=>{

  const [tstudentlist,settstudentlist]=useState([{id:1,name:"siva"},{id:2,name:"vicky"},{id:3,name:"karthi"}])
  const [favstudent,setfavstudent]=useState([])
  const [status,setstatus]=useState(false)

  return(
    <Arrcontext.Provider value={{tstudentlist,settstudentlist,favstudent,setfavstudent,status,setstatus}}>
      {data.children}
    </Arrcontext.Provider>
  )
}
export default Arrcontextprovider
export {Arrcontext}