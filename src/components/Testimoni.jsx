import React from 'react'
import TestimoniCard from './TestimoniCard'

const testimoni = [
    {
        id: 1,
        name: "Sophie L",
        status: "Verified Buyer",
        theme: "white",
        comment: "I've been using the Milky Jelly Cleanser for two years and my skin has never looked better. It just works."
    },
    {
        id: 2,
        name: "Maya K",
        status: "Verified Buyer",
        theme: "red",
        comment: "Futuredew is my holy grail. It gives my skin that 'just had a facial' glow every single morning."
    },
    {
        id: 3,
        name: "Ashley G",
        status: "Verified Buyer",
        theme: "white",
        comment: "The Solution finally cleared my skin after years of searching. Can't believe it took me this long."
    },
]

const Testimoni = () => {
  return (
    <div className="space-y-4 mx-auto mt-20 mb-15">
        <div className="flex flex-col justify-center items-center space-y-7 mx-auto p-5 lg:p-8">
            <p className="uppercase tracking-wide text-xs sm:text-sm lg:text-base text-red font-semibold mb-4">REAL REVIEW</p>
            <p className="lg:text-5xl text-2xl font-bold mb-9">What the community <em className='italic-serif text-dark'>says</em></p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-30">
                {testimoni.map((t) => (
                    <TestimoniCard key={t.id} data={t}/>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Testimoni