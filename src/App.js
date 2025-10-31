import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import InteriorDesignPage from './Pages/InteriorDesign/InteriorDesign'
import ArchitecturePage from './Pages/Architect/Architect'
import EngineeringWorksPage from './Pages/EngineeringWorks/EngineeringWorks'

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path='interior-design' element={<InteriorDesignPage/>}/>
      <Route path='architect-design' element={<ArchitecturePage/>}/>
      <Route path='engineering-works' element={<EngineeringWorksPage/>}/>





    </Routes>
    
    
    </BrowserRouter>
    
    </>
  )
}

export default App
