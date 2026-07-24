import React from 'react'

const ProductCard = ({ name, img, price }) => {
  return (
    <div className="bg-white rounded-2xl flex flex-col overflow-hidden shadow-md card-lift">
      <div className="card-img-wrap relative">
        <div className="w-full aspect-3/4 bg-linear-to-br from-rose-50 to-blush/40 flex items-center justify-center">
          <img src={img} alt={name} className='h-full w-full object-cover' />
        </div>
      <span className="badge absolute top-2 left-2 bg-red text-white lg:text-sm text-xs">Best Seller</span>
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="text-sm text-muted">Best Seller</h3>
        <h1 className="text-lg font-semibold">{name}</h1>
        <div className="flex justify-between mt-3">
          <h3 className="text-lg text-red font-semibold">{price}</h3>
          <button className="w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-red/10 hover:bg-red hover:text-white text-red flex items-center justify-center transition text-sm font-bold">+</button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard