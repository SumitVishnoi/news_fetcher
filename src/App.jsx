import { useContext } from "react"
import Category from "./components/Category"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import { NewsContext } from "./context/NewsContext"
import Loader from "./components/Loader"

function App() {
  const {theme, loading} = useContext(NewsContext)

  return (
   <div className={`${theme && "bg-white"}`}>
    <Navbar />
    <Category />
    {loading ? <Loader /> : <Home />}
    <Footer />
   </div>
  )
}

export default App
