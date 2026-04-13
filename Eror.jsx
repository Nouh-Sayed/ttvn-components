import React from 'react'
import { FaArrowRight } from "react-icons/fa";



const Eror = () => {
    return (

        <>

            <main className="grid min-h-full place-items-center bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
                <div className="text-center">
                    <h1 className="text-[150px] font-semibold text-indigo-400 text-center">404</h1>
                    <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
                        Page not found
                    </h1>

                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <a
                            href="/BentoGallery"
                            className="group inline-flex items-center gap-2 
rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md 
  hover:bg-indigo-700 transition w-24 h-12"
                        >
                            <span> home</span>
                            <FaArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1 mt-1" />
                        </a>
                        <a
                            href="/Contact"
                            className="group inline-flex items-center gap-2 
  rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md 
  hover:bg-indigo-700 transition w-24 h-12"
                        >
                            <span>contact</span>
                            <FaArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1 mt-1" />
                        </a>
                    </div>
                </div>
            </main>
        </>
    )
}


export default Eror;