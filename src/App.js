import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import InteriorDesignPage from './Pages/InteriorDesign/InteriorDesign'
import ArchitecturePage from './Pages/Architect/Architect'
import EngineeringWorksPage from './Pages/EngineeringWorks/EngineeringWorks'
import ResidentialDesignPage from './Pages/Residental/ResidentalDesignPage'
import HospitalDesignPage from './Pages/Hospital/HospitalDesignPage'
import CommercialDesignPage from './Pages/Commercial/CommercialDesignPage'
import About from './Pages/About/About'
import Portfolio from './Pages/Portfolio/Portfolio'
import Blog from './Pages/Blog/Blog'
import BlogDetail from './Pages/Blog/BlogDetail'
import Contact from './Pages/Contact/Contact'
import PrivacyPolicy from './Pages/Legal/PrivacyPolicy'
import Terms from './Pages/Legal/Terms'
import NotFound from './Pages/NotFound/NotFound'
import WhatsAppButton from './Components/WhatsAppButton/WhatsAppButton'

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
      <Route path='about' element={<About/>}/>
      <Route path='portfolio' element={<Portfolio/>}/>
      <Route path='blog' element={<Blog/>}/>
      <Route path='blog/:slug' element={<BlogDetail/>}/>
      <Route path='contact' element={<Contact/>}/>
      <Route path='privacy-policy' element={<PrivacyPolicy/>}/>
      <Route path='terms' element={<Terms/>}/>
      <Route path='*' element={<NotFound/>}/>
    </Routes>

    <WhatsAppButton/>

    </BrowserRouter>

    </>
  )
}

export default App
