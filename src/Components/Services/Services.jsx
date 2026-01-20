import React from 'react'
import assets from '../../assets/assets'
import Title from '../Title/Title'
import ServicesCard from '../ServicesCard/ServicesCard'
import { motion } from "motion/react"
const Services = () => {
    const servicesData = [
    {
    title: 'Content marketing',
    description: 'We help you execute your plan and deliver results.',
    icon: assets.marketing_icon
},
{
    title: 'Content writing',
    description: 'We help you create a marketing strategy that drives results.',
    icon: assets.content_icon,
},
{
    title: 'Social media',
    description: 'We help you build a strong social media presence and engage with your audience.',
    icon: assets.social_icon,
},
{
    title: 'Advertising',
    description: 'We help you create and manage effective advertising campaigns.',
    icon: assets.ads_icon,
}
    ]
    return (
        <motion.div
        initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6,  }}
            viewport={{once:true}}
        id='services' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 
        pt-30 text-gray-700 dark:text-white'>
            <img src={assets.bgImage2} alt="" className="absolute -top-110 -left-70 -z-1 dark:hidden"/>
            
            <Title title='How can we help?' desc='From content strategy to social media management, we have you covered.'/>
        <div className="flex flex-col md:grid grid-cols-2 ">
            {servicesData.map((service, index)=>(
                <ServicesCard key={index} service={service} index={index}/>
            ))}
        </div>
        </motion.div>
    )
}

export default Services