import { Link } from "react-router-dom"

function Header(){
    return(
        <div className="bg-[#EB7071] p-10 flex gap-20 justify-start text-white text-2xl">
        <Link to={'/'}>List of students</Link>
        <Link to={'/favstudent'}>Favourite students</Link>
        </div>
    )
}

export default Header