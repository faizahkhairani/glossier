
import React from 'react'
import { useState } from 'react'
import Button from './Button'
import { X, Menu } from 'lucide-react'


const Navbar2 = () => {
    const navItems = ["Skincare", "Makeup", "Body", "Fragrance", "About"]
    const [isOpen, setIsOpen] = useState(false)
    const handleClose = () => setIsOpen(false)
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
        <div className="bg-cream/95 backdrop-blur-md border-b border-blush/40 px-4 sm:px-5 h-15 lg:h-27 flex items-center justify-between">
            <a href="#" className="lg:text-4xl text-xl font-extrabold italic text-dark tracking-tight select-none">
                Glossier.
            </a>

            <div className="hidden md:flex items-center gap-6">
                {navItems.map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="hover:text-red transition-colors text-2xl"
                    >
                        {item}
                    </a>
                ))}
            </div>

            <div className="flex items-center gap-2">
                <div className="hidden md:flex gap-2">
                <Button variant="outline-red" href="#login">
                    Log in
                </Button>
                <Button href="#shop">
                    Shop
                </Button>

                </div>
                <Button
                variant="ghost"
                className="md:hidden"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                >
                    {isOpen ? (
                        <X className="w-4 h-4" />
                    ) : (
                        <Menu className="w-4 h-4" />
                    )}
                </Button>
            </div>

        </div>
        {/* mobile dropdown */}
        <div className={`md:hidden bg-cream/95 backdrop-blur-md border-t border-blush/30 overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"}`}>
            <div className="px-6 py-4 flex flex-col gap-1 text-sm font-medium text-dark/80">
                {navItems.map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="py-2 border-b border-blush/20 hover:text-red"
                        onClick={handleClose}
                    >
                        {item}
                    </a>
                ))}

                {/* login + shop masuk ke mobile menu */}
                <a href="#login" className="py-2 border-b border-blush/20 hover:text-red" onClick={handleClose}>
                    Log in
                </a>
                <a
                    href="#shop"
                    className="mt-3 text-center py-2.5 px-4 text-sm font-semibold bg-red text-white rounded-full hover:bg-red transition"
                    onClick={handleClose}
                >
                    Shop
                </a>
            </div>
        </div>
    </header>
  )
}

export default Navbar2
