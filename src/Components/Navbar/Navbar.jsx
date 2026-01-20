import React from 'react'
import { useState } from 'react'    
import assets from '../../assets/assets'
import ThemeToogle from '../ThemeToogleBtn/ThemeToogle';
import { motion } from "motion/react"

const Navbar = ({theme, setTheme}) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLinkClick = () => {
        setTimeout(() => setSidebarOpen(false), 100);
    };

    return (
        <>
            {/* Backdrop - transparent overlay when sidebar is open */}
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-10 sm:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className='flex justify-between items-center px-4
            sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl
            font font-medium bg-white/50 dark:bg-gray-900/70'>

                <img src={theme === 'dark' ? assets.logo_dark : assets.logo}
                className='w-32 sm:w-40' alt="logo" />
                
                {/* Navigation Links */}
                <div className={`
                text-gray-700 dark:text-white sm:text-sm
                ${sidebarOpen ? 'max-sm:translate-x-0' : 'max-sm:translate-x-full'}
                max-sm:fixed top-0 bottom-0 right-0 max-sm:w-60 max-sm:pl-10
                max-sm:min-h-screen max-sm:h-full max-sm:flex-col
                max-sm:bg-primary max-sm:text-white max-sm:pt-20
                flex sm:items-center gap-5 transition-transform duration-300 z-30`}>

                    <img src={assets.close_icon} alt="close" className='w-5 absolute right-4
                    top-4 sm:hidden cursor-pointer' onClick={() => setSidebarOpen(false)}/>

                    <a onClick={handleLinkClick} href="#" className="sm:hover:border-b cursor-pointer">Home</a>
                    <a onClick={handleLinkClick} href="#services" className="sm:hover:border-b cursor-pointer">Services</a>
                    <a onClick={handleLinkClick} href="#our-work" className="sm:hover:border-b cursor-pointer">Our Work</a>
                    <a onClick={handleLinkClick} href="#contact-us" className="sm:hover:border-b cursor-pointer">Contact Us</a>
                </div>

                {/* Icons and Button */}
                <div className='flex items-center gap-2 sm:gap-4'>
                    
                    {/* Light/Dark Mode Toggle */}
                    <ThemeToogle theme={theme} setTheme={setTheme}/>

                    {/* Mobile Menu Icon */}
                    <img src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} 
                    alt="menu" 
                    className='w-8 sm:hidden cursor-pointer' 
                    onClick={() => setSidebarOpen(true)}/>

                    {/* Contact Button (Desktop) */}
                    <a href="#contact-us"
                    className='text-sm max-sm:hidden flex items-center gap-2 bg-primary text-white
                    px-6 py-2 rounded-full hover:scale-105 transition-all cursor-pointer'>
                        Contact Us
                        <img src={assets.arrow_icon} alt='arrow' width={14}/>
                    </a>
                    
                </div>
            </motion.div>
        </>
    )
}

export default Navbar