import React from 'react'
import ServiceCard from './ServiceCard'

export default function ServiceComponent() {
    return (
        <>
            <div className="mt-14 lg:mt-20 flex flex-col items-center px-4 sm:px-6 lg:px-12 xl:px-24 2xl:px-32">
                <div className="w-full max-w-screen-2xl mx-auto flex flex-col items-center">
                    <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold outlined-text uppercase tracking-widest text-center">
                        Services
                    </div>

                    <div className="w-full flex justify-center mt-10 lg:mt-16">
                        <ServiceCard />
                    </div>
                </div>
            </div>
        </>
    )
}