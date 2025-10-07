import {Routes, Route} from "react-router-dom"

import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import Homepage from "./pages/Homepage"
import Gallery from "./pages/Gallery"
import Mint from "./pages/Mint"
import AboutUs from "./pages/AboutUs"


function App() {


  return (
    <div>
      {/* Navbar */}
      <Navbar/>

      {/* Content */}
      <Routes>
        <Route path="/" element={<Homepage/>}/>
        <Route path="/gallery" element={<Gallery/>}/>
        <Route path="/mint" element={<Mint/>}/>
        <Route path="/about-us" element={<AboutUs/>}/>
      </Routes>
      
      <Footer/>
    </div>
  )
}

export default App
