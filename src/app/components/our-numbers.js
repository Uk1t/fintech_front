"use client";
import React, {useState, useLayoutEffect, useRef, useEffect} from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {useViewPortStore} from "@/app/store/store";

export const OurNumbers = ({link}) => {
    const {isMobile} = useViewPortStore();
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const numberRefs = useRef([]);

    gsap.registerPlugin(ScrollTrigger);

    useEffect(() => {

        const timeout = setTimeout(() => {
            gsap.from(".animated_items", {
                y: 100,
                opacity: 0,
                duration: 1.5,
                ease: "power3.out",
                stagger: 0.3,
                scrollTrigger: {
                    trigger: "#digits",
                    start: "top 85%",
                    once: true,
                },
            });

            numberRefs.current.forEach((el, index) => {
                if (el) {
                    const targetValue = parseInt(el.dataset.value, 10);
                    let start = 0;
                    let frame;

                    const updateNumber = (progress) => {
                        el.innerText = Math.round(gsap.utils.interpolate(0, targetValue, progress));
                    };

                    gsap.to({ progress: 0 }, {
                        progress: 1,
                        duration: 3, // Делаем анимацию медленнее
                        ease: "power2.out",
                        onUpdate: function () {
                            updateNumber(this.targets()[0].progress);
                        },
                        scrollTrigger: {
                            trigger: el,
                            start: "top 100%",
                            once: true,
                        },
                    });
                }
            });

        }, 100);

        return () => clearTimeout(timeout);
    }, []);



    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <div id={link} className="container py-16">
            <div
                className="w-full py-6 lg:py-16 bg-dop-bg text-white-t rounded-[48px] overflow-y-hidden"
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{
                    background: isHovered
                        ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(1,70,249,0.5) 0%, rgba(134,2,249,0.1) 70%)`
                        : "rgb(27 26 26 / var(--tw-bg-opacity, 1))",
                }}
            >
                <div className="flex items-center justify-center gap-4 pb-8 lg:pb-14">
                    <Image src="/media/icons/arrow-left.svg" width={isMobile?13.5:27} height={isMobile?24:48} alt="arrow" loading="lazy" decoding="async" />
                    <h2 className="-mb-2 text-xl lg:text-h2 text-white-t font-over">Наши цифры</h2>
                    <Image src="/media/icons/arrow-right.svg" width={isMobile?13.5:27} height={isMobile?24:48} alt="arrow" loading="lazy" decoding="async" />
                </div>
                <div className="flex flex-col lg:flex-row justify-center gap-6 px-6">
                    <div className="flex flex-col lg:min-w-[420px] animated_items">
                        <div className="flex w-full">
                            <div className="-mb-4 lg:-mb-8 text-[96px] lg:text-[128px] text-purple-b font-over font-medium leading-[1.15]">
                                <span ref={(el) => (numberRefs.current[0] = el)}
                                      data-value="200">0</span>+
                            </div>
                        </div>
                        <div className="text-xl lg:text-h2 font-over">проектов</div>
                    </div>
                    <div className="flex flex-col lg:min-w-[420px] animated_items">
                        <div className="flex gap-8 w-full">
                            <div className="-mb-4 lg:-mb-8 text-[96px] lg:text-[128px] text-purple-b font-over font-medium leading-[1.15]">
                                <span ref={(el) => (numberRefs.current[1] = el)}
                                      data-value="15">0</span>+
                            </div>
                            <div className="max-w-[150px] pt-4">Крупных партнеров во всем мире</div>
                        </div>
                        <div className="text-xl lg:text-h2 font-over">партнеров</div>
                    </div>
                    <div className="flex flex-col lg:min-w-[420px] animated_items">
                        <div className="flex gap-8 w-full ">
                            <div
                                ref={(el) => (numberRefs.current[2] = el)}
                                data-value="4"
                                className="-mb-4 lg:-mb-8 text-[96px] lg:text-[128px] text-purple-b font-over font-medium leading-[1.15]"
                            >
                                0
                            </div>
                            <div className="max-w-[220px] pt-4">4 года в блокчейн-разработке</div>
                        </div>
                        <div className="text-xl lg:text-h2 font-over">года</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OurNumbers;
