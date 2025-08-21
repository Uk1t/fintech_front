"use client";
import React, { useEffect, useRef } from "react";
import DirectionsItem from "@/app/components/directions-item";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {useAnchorStore, useViewPortStore} from "@/app/store/store";
import { useIntersection } from "react-use";
import Image from "next/image";

export function Directions({ setShowPopup, activeAnchor, link, content, slides }) {
    const {isMobile} = useViewPortStore();
    gsap.registerPlugin(ScrollTrigger);

    useEffect(() => {
        const timeout = setTimeout(() => {
            gsap.from(".directionTitle", {
                y: 150,
                opacity: 0,
                duration: 1.5,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".directions",
                    start: "top 90%",
                    end: "top 40%",
                    scrub: 1,
                }
            });

            gsap.utils.toArray(".directionItem").forEach((item, index) => {
                gsap.from(item, {
                    y: 120 + index * 20, // Каждый элемент опускается чуть ниже предыдущего
                    opacity: 0,
                    duration: 1.8,
                    ease: "power3.out",
                    delay: index * 0.4, // Появление с небольшой задержкой
                    scrollTrigger: {
                        trigger: item,
                        start: `top ${80 - index * 7}%`, // Старт анимации немного разный для каждого элемента
                        end: "top 50%",
                        scrub: 1.5,
                    }
                });
            });
        }, 100); // Задержка на 100 мс для стабильности

        return () => clearTimeout(timeout); // Очистка таймера при размонтировании компонента
    }, []);

    const setActiveAnchor = useAnchorStore((state) => state.setActiveAnchor);
    const intersectionRef = useRef(null);
    const intersection = useIntersection(intersectionRef, { threshold: 0.4 });

    useEffect(() => {
        if (intersection?.isIntersecting) {
            setActiveAnchor(activeAnchor);
        }
    }, [activeAnchor, intersection?.isIntersecting]);

    return (
        <div id={link} className="directions container py-16 lg:flex flex-col justify-center items-center text-white-t"
             ref={intersectionRef}>
            <div className="flex items-center justify-center gap-4 pb-12">
                <Image src={'/media/icons/arrow-left.svg'}
                       width={isMobile ? 13.5 : 27}
                       height={isMobile ? 24 : 48}
                       alt="arrow"
                       loading="lazy"
                       decoding="async"/>
                <h2 className="-mb-2 text-xl lg:text-h2 text-white-t font-over">{content.title}</h2>
                <Image src={'/media/icons/arrow-right.svg'}
                       width={isMobile ? 13.5 : 27}
                       height={isMobile ? 24 : 48}
                       alt="arrow"
                       loading="lazy"
                       decoding="async"/>
            </div>

            <div className="directions_items py-12 flex max-lg:flex-col gap-6">
                {slides.map((item, index) => (
                    <DirectionsItem key={index} text={item.main_text} title={item.title} icon={item.icon}
                                    className="directionItem" setShowPopup={setShowPopup}/>
                ))}
            </div>
        </div>
    );
}

export default Directions;
