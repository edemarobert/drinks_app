import React from 'react'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'
import HeroSection from './sections/HeroSection'
import MessageSection from './sections/MessageSection';
import FlavourSection from './sections/FlavourSection';
import NavBar from './components/NavBar';
gsap.registerPlugin(ScrollTrigger, SplitText);
const App = () => {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <MessageSection />
      <FlavourSection />
    </main>
  )
}

export default App