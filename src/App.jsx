import { useState } from 'react'
import { Header } from './Components/Header'
import  Home  from "./Components/Home";
import Fetch from "./Components/Fetch";


function App() {


   const [category, setCategory] = useState('general')

  return (
    <>
      <Header/>
      <Home setCategory={setCategory}/>
      <Fetch category={category}/>
    </>
  )
}

export default App
