import AppRoutes from "./Routes/AppRoutes"
import Navbar from "./Components/Common/Navbar"
import Footer from "./Components/Common/Footer"

function App() {
  return (
    <div className="">
    <Navbar/>
    <AppRoutes/>
    <Footer/>
    </div>
  )
}

export default App