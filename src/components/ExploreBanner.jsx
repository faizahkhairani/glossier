import React from 'react'
import Button from './Button'

const ExploreBanner = () => {
  return (
    <section className="max-w-8xl mx-auto px-4 sm:px-6 sm:py-20">
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-linear-to-br from-blush via-rose-100 to-cream min-h-75 sm:min-h-150 flex items-center shadow-md">
        {/* <div class="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-red/10 blur-3xl"></div>
        <div class="absolute -bottom-8 -left-8 w-48 h-48 rounded-full bg-blush blur-2xl"></div> */}
        <div className="relative z-10 p-6 sm:p-10 md:p-16 max-w-4xl space-y-6">
            <p className="uppercase tracking-wide text-xs sm:text-sm lg:text-base text-red font-semibold">EXPLORE GLOSSIER</p>
            <p className="text-black text-2xl lg:text-6xl font-bold mt-4">Real Products that <em className="italic-serif text-dark">really</em> make you feel good</p>
            <p className=" text-muted text-md lg:text-xl">From skin tints to serums — something for every step of your beauty journey.</p>
            <Button variant='red' size='lg'>Shop BestSellers →</Button>
        </div>
      <div className="absolute right-6 top-1/2 -translate-y-1/2 bg-red rounded-2xl p-5 text-white hidden md:block w-75 shadow-2xl">
      <p className="text-md font-semibold uppercase tracking-widest opacity-70 mb-2">Start with</p>
      <p className="text-2xl font-bold leading-tight">The Skincare Edit</p>
      <p className="text-xl opacity-70 mt-1 mb-3">6 bestselling essentials</p>
      <Button variant='cream' size='sm'>Explore →</Button>
      </div>
      </div>
    </section>
  )
}

export default ExploreBanner