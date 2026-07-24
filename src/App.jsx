import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductSection from './components/ProductSection'
import BrandStory from './components/BrandStory'
import ExploreBanner from './components/ExploreBanner'
import Testimoni from './components/Testimoni'
import Categories from './components/Categories'
import Footer from './components/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Hero/>
      <Categories />
      <ProductSection/>
      <BrandStory />
      <ExploreBanner />
      <Testimoni />
      <Footer />
    </>
  )
}

export default App
