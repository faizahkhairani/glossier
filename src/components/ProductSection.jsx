import React from 'react'
import ProductCard from './ProductCard'
import Button from './Button'
import ProductOne from "../assets/product-1.avif"
import ProductTwo from "../assets/product-2.avif"
import ProductThree from "../assets/product-3.avif"
import ProductFour from "../assets/product-4.avif"
import ProductFive from "../assets/product-5.avif"

const products = [
  {
    id: "1",
    name: "Cloud Paint Blush", 
    img: ProductOne,
    price: "$20"
  },
  {
    id: "2",
    name: "Boy Brow",
    img: ProductTwo,
    price: "$25"
  },
  {
    id: "3",
    name: "Red Lip Liner",
    img: ProductThree,
    price: "$35"
  },
  {
    id: "4",
    name: "Futuredew Oil Serum",
    img: ProductFour,
    price: "$45"
  },
  {
    id: "5",
    name: "Stretch Fluid Foundation",
    img: ProductFive,
    price: "$55"
  }
]

const ProductSection = () => {
  return (
    <div className="mx-auto px-8 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 min-h-screen bg-white">
      <div className="flex flex-col lg:flex-row lg:gap-8 lg:justify-between lg:items-end mb-10 sm:mb-14">
      <div className="flex flex-col gap-2 sm:gap-3 mb-6 lg:mb-0">
          <p className="uppercase tracking-wide text-xs sm:text-sm lg:text-base text-red font-semibold">Best Seller</p>
          <h2 className='text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight'>
              Featured <em className='italic font-extralight'>Products</em>
          </h2>
      </div>
      <p className='text-sm sm:text-base lg:text-[17px] text-muted leading-relaxed max-w-xs'>Simple ingredients, real results everything to look like yourself, only better.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-5 max-w-8xl gap-5 sm:grid-cols-6">
        {products.map((p) => (
          <ProductCard
          key={p.id}
          {...p} 
          />
        ))}
      </div>
      <div className="flex items-center justify-center mt-10">
        <Button variant='outline'>
          Shop Now →
        </Button>
      </div>
    </div>
  )
}

export default ProductSection