import React from "react";
import Image from "next/image";
import { ContainerScroll } from "@/src/components/ui/container-scroll-animation";
ContainerScroll
function Hero() {
    return (
        <section className="bg-gray-50 flex items-center flex-col">
            <div className="flex flex-col overflow-hidden">
                <ContainerScroll
                    titleComponent={
                        <>
                            <h1 className="text-8xl text-pink-300 font-light dark:text-white font-serif">
                               Manage Your Money<br />
                                <span className="text-9xl font-mono md:text-[6rem] text-pink-500 font-bold mt-1 leading-none">
                                    Like A Boss
                                </span>
                            </h1>
                        </>
                    }
                >
                    <Image
                        src={'/dashboard.png'}
                        alt="hero"
                        height={720}
                        width={1400}
                        className="mx-auto rounded-2xl object-cover h-full object-left-top"
                        draggable={false}
                    />
                </ContainerScroll>
            </div>
        </section>
    )
}
export default Hero