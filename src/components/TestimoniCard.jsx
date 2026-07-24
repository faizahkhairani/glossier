import React from 'react'

const TestimoniCard = ({data}) => {
  const isWhite = data.theme === 'white'
  const cardClasses = isWhite
    ? 'bg-white text-dark border border-slate-200'
    : 'bg-red text-white'
  const quoteText = isWhite ? 'text-dark/90' : 'text-white/90'
  const starColor = isWhite ? 'text-red' : 'text-white'
  const infoText = isWhite ? 'text-dark/90' : 'text-white/90'
  const badgeBg = isWhite ? 'bg-dark text-white' : 'bg-white/20 text-white'

  return (
     <div className={`${cardClasses} rounded-3xl p-5 sm:p-9 shadow-sm card-lift`}>
      <div className={`flex gap-0.5 ${starColor} text-xl mb-3`}>★★★★★</div>
      <p className={`lg:text-xl text-md leading-relaxed italic ${quoteText}`}>"{data.comment}"</p>
      <div className="flex items-center gap-3 mt-5">
        <div className={`${badgeBg} w-10 h-10 rounded-full flex items-center justify-center lg:text-md text-xs font-bold shrink-0`}>{data.name.charAt(0)}</div>
        <div>
          <p className={`lg:text-lg text-sm font-semibold ${infoText}`}>{data.name}.</p>
          <p className={`lg:text-md text-xs ${infoText}`}>{data.status}</p>
        </div>
      </div>
    </div>
  )
}

export default TestimoniCard