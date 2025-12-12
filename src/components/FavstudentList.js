import { useContext } from "react"
import { Arrcontext } from "../context/ArrContextProvider"

const Favstudentlist=()=>{

    function handledlt(idx){
        setfavstudent(favstudent.filter((item,index)=> index !== idx))
    }
    const {favstudent,setfavstudent}=useContext(Arrcontext)
    return (
        favstudent.map((item,idx)=>{
            return(<><h1 key={idx} >{item.name} <button onClick={()=>{handledlt(idx)}}>Delete</button> </h1></>)
        })
)
}
export default Favstudentlist