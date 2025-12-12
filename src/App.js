import { BrowserRouter, Routes, Route } from "react-router-dom"
import Favstudentlist from "./components/FavstudentList"
import Header from "./components/header"
import Studentlist from "./components/StudentList"
import Arrcontextprovider from "./context/ArrContextProvider"

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Header></Header>
        <Arrcontextprovider>
          <Routes>
            <Route path="/" element={<Studentlist/>}></Route>
            <Route path="/favstudent" element={<Favstudentlist/>}></Route>
          </Routes>
        </Arrcontextprovider>
      </BrowserRouter>
    </div>
  )
}
export default App