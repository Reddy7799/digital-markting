import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home0 from "./don/home0"
import Home1 from "./don/home1"
import Home2 from "./don/home2"
import Home3 from "./don/home3"
import Home4 from "./don/home4"
import Otherservice from './don/otherservice'
import Service from "./don/service"
import Text from "./don/text"
import Footer from "./don/footer"
import Whatsupp2 from './assets/whatupp2'
import Header from "./don/header"
import Icons from "./don/icons"
import Project from "./don/project"
import Home5 from "./don/home5"


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Home5/>
      <Home1/>
      <Home2/>
      <Home3/>
      <Service/>
      <Icons/>
      <Project/>
      <Text/>
      <Home4/>
      <Otherservice/>
       <Home0/>
      <Footer/>
      <Whatsupp2/>
    </>
  )
}

export default App
