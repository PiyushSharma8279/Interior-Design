import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import InteriorDesignPage from './Pages/InteriorDesign/InteriorDesign'
import ArchitecturePage from './Pages/Architect/Architect'
import EngineeringWorksPage from './Pages/EngineeringWorks/EngineeringWorks'
import ResidentialDesignPage from './Pages/Residental/ResidentalDesignPage'
import HospitalDesignPage from './Pages/Hospital/HospitalDesignPage'
import CommercialDesignPage from './Pages/Commercial/CommercialDesignPage'

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path='interior-design' element={<InteriorDesignPage/>}/>
      <Route path='architect-design' element={<ArchitecturePage/>}/>
      <Route path='engineering-works' element={<EngineeringWorksPage/>}/>
      <Route path='residental-design' element={<ResidentialDesignPage/>}/>
      <Route path='hospital-design' element={<HospitalDesignPage/>}/>
      <Route path='commercial-design' element={<CommercialDesignPage/>}/>



    </Routes>
    
    
    </BrowserRouter>
    
    </>
  )
}

export default App
