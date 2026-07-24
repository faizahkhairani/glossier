import React from 'react'
import Button from './Button'
import img1 from '../assets/glossier-blush.jpg'
import img2 from '../assets/women-hero.jpg'
import img3 from '../assets/banner-1.avif'


const BrandStory = () => {
  return (
    <div className='mx-auto min-h-screen px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 max-w-8xl'>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
                <p className="uppercase tracking-wide text-xs sm:text-sm lg:text-base text-red font-semibold mb-3">Our Philosophy</p>
                <p className="text-lg sm:text-4xl font-light leading-relaxed text-dark/80">
                Before we launched Glossier in 2014, we started as
                <em className="italic-serif text-dark">  Into The Gloss</em> a beauty website devoted to sharing real information with real people.
                </p>
                <p className="text-lg sm:text-4xl font-bold leading-relaxed mt-2 text-dark">
                Beauty shouldn't
                <em className="italic-serif text-red font-normal"> be built in a boardroom it should be built by you.</em>
                </p>
                <Button variant='outline-red' size='md' className='mt-3'>Our Philosophy →</Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl overflow-hidden bg-black aspect-square bg-linear-to-br flex items-end justify-end">
                    <div className="rounded-2xl overflow-hidden aspect-square bg-indigo-500 mt-6">
                        </div>
                        <img 
                        src={img1} 
                        alt="image 1"
                        className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="rounded-2xl overflow-hidden aspect-square bg-indigo-500 mt-6">
                        <img 
                        src={img2} 
                        alt="image 2"
                        className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="rounded-2xl overflow-hidden aspect-square bg-linear-to-br bg-amber-500 -mt-4">
                    <img 
                    src={img3} 
                    alt="image 2"
                    className="w-full h-full object-cover"
                    />
                    </div>
                    <div className="rounded-2xl overflow-hidden aspect-square bg-linear-to-br bg-red flex items-center justify-center">
                    <span className="text-white font-bold italic text-2xl lg:text-4xl">Glossier.</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default BrandStory