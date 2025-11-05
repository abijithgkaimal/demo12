import { Routes, Route } from "react-router-dom";
import Head from "./components/Head"
import Foot from "./components/Foot"
import Loginpage from "./pages/LoginPage"
import Dash from "./pages/Dash"
import RegisterPage from "./pages/RegisterPage"
import './App.css'

function App() {

  return (
    <>
    <Head/>
    <Routes>
    <Route path="/" element={<Loginpage/>}/>
    <Route path="/dashboard" element={<Dash/>}/>
    <Route path="register" element={<RegisterPage/>}/>
    </Routes>
    <Foot/> 
    </>
  )
}

export default App
