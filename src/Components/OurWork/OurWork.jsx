import React from 'react'
import Title from '../Title/Title'
import assets from '../../assets/assets'
import { motion } from "motion/react"

const OurWork = () => {

        const workData = [
    {
        title: "Mobile App Marketing",
        description: "We turn bold ideas into powerful digital solutions that connect, engage, and inspire users.",
        image: assets.work_mobile_app,
    },
    {
        title: "Dashboard management",
        description: "We build modern, responsive websites that deliver seamless user experiences across all devices.",
        image: assets.work_dashboard_management,
    },
    {
        title: "Fitness App Promotion",
        description: "Data-driven marketing strategies that boost visibility, engagement, and business growth.",
        image: assets.work_fitness_app,
    },
    ];

    return (
        <motion.div
        initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6,  }}
            viewport={{once:true}}
        id="our-work" className="flex flex-col items-center gap-7 px-4 sm:px-12
        lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white">
            <Title title='Our latest work' desc='From content strategy to social media management, we have you covered.'/>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
            {
                workData.map((work, index)=>(
                    <div key={index} className="hover:scale-102 duration-500 transition-all cursor-pointer">
                        <img src={work.image} alt={work.title} className="w-full rounded-xl"/>
                        <h3 className="text-lg mb-2 font-semibold mt-3">{work.title}</h3>
                        <p className="text-sm opacity-60 w-5/6">{work.description}</p>
                    </div>
                ))
            }
            </div>
        </motion.div>
    )
}

export default OurWork