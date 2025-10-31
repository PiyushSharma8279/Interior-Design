import React, { useEffect } from "react";
import Header from '../Components/Header/Header'
import HomeSlider from '../Components/Home/HomeSlider'
import ImageGrid from '../Components/Home/ImageGrid'
import AboutSection from '../Components/Home/AboutSection'
import ContactSection from '../Components/Home/ContactSection'
import Footer from '../Components/Footer/Footer'
import OurBlog from '../Components/Home/OurBlog'
import OurServices from '../Components/Home/OurService'
import StatsSection from '../Components/Home/StatsSection'
import InteriorPortfolio from "../Components/Home/ImageGrid";

function Home() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return (
        <>
        <Header/>
        <HomeSlider/>
        <OurServices/>
        <InteriorPortfolio/>
        <AboutSection/>
        <OurBlog/>
        <StatsSection/>
        <ContactSection/>
        <Footer/>
        
        </>
    )
}

export default Home
