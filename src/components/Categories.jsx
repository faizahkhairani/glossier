import React from 'react'
import img2 from '../assets/balm.avif'
import img1 from '../assets/fragrance.avif'
import img3 from '../assets/skincare.avif'
import img4 from '../assets/makeup.avif'

const Categories = () => {
  return (
    <div className="p-6 mx-auto lg:p-8 bg-white mt-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
            <div className="overflow-hidden aspect-square">
                <img 
                    src={img1} 
                    alt="pic1" 
                    className="w-full h-full object-cover"
                />
            </div>
                <p className="mt-2 text-sm lg:text-xl font-medium">
                    Fragrance
                </p>
            </div>
            <div>
            <div className="overflow-hidden aspect-square">
                <img 
                    src={img2} 
                    alt="pic1" 
                    className="w-full h-full object-cover"
                />
            </div>
                <p className="mt-2 text-sm lg:text-xl font-medium">
                    Balm
                </p>
            </div>
            <div>
            <div className="overflow-hidden aspect-square">
                <img 
                    src={img3} 
                    alt="pic1" 
                    className="w-full h-full object-cover"
                />
            </div>
                <p className="mt-2 text-sm lg:text-xl font-medium">
                    Skincare
                </p>
            </div>
            <div>
            <div className="overflow-hidden aspect-square">
                <img 
                    src={img4} 
                    alt="pic1" 
                    className="w-full h-full object-cover"
                />
            </div>
                <p className="mt-2 text-sm lg:text-xl font-medium">
                    Makeup
                </p>
            </div>
            

        </div>
    </div>
  )
}

export default Categories