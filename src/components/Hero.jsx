import React from 'react'
import GlossierLipImg from '../assets/glossier-lip.jpg'
import GlossierLip2 from '../assets/glossier-lip2.jpg'

const Hero = () => {
    const marqueeItems = ["Skincare", "Makeup", "Body", "Fragrance", "New Arrivals", "Community"]
  return (
    <>
    <section className="relative w-full overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 h-125 md:h-screen">
            <div className="relative h-full">
                <img src={GlossierLipImg} alt="Picture 1" className="w-full h-full object-cover"/>
            </div>
            <div className="relative h-full md:block hidden">
                <img src={GlossierLip2} alt="Picture 2" className="w-full h-full object-cover"/>
            </div>
        </div>
    </section>
        <div className="bg-red py-3 overflow-hidden select-none">
            <div className="marquee-track text-white/90 text-sm font-semibold tracking-widest uppercase">
                {/* duplicate untuk seamless loop */}
                {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={i} className="flex items-center">
                    <span className="px-5">{item}</span>
                    <span className="px-1 opacity-40">✦</span>
                </span>
                ))}
            </div>
        </div>
    </>
  )
}

export default Hero