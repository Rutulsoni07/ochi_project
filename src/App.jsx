import About from './Components/About'
import Award from './Components/Award'
import Eyes from './Components/Eyes'
import Feature from './Components/Feature'
import Footer from './Components/Footer'
import LandingPage from './Components/LandingPage'
import Marquee from './Components/Marquee'
import Navbar from './Components/Navbar'
import LocomotiveScroll from "locomotive-scroll";


function App() {
  
  const locomotiveScroll = new LocomotiveScroll();
  return (
    <div className='w-full min-h-screen   '>
    <Navbar/>
    <LandingPage/>
    <Marquee/>
    <About/>
    {/* <Eyes/> */}
    <Award/>
    <Feature/>
    <Footer/>
    </div>
  )
}

export default App
