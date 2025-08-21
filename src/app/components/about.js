'use client';

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import {useAnchorStore} from "@/app/store/store";
import {useIntersection} from "react-use"; // Используем SplitType вместо SplitText

export function About({ activeAnchor, link, content }) {
    gsap.registerPlugin(ScrollTrigger);

    const textRef = useRef(null);

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (!textRef.current) return;

            // Разбиваем текст на слова и символы
            const splitText = new SplitType(textRef.current, { types: "words, chars" });

            gsap.fromTo(
                splitText.chars,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 0.05,
                    stagger: 0.015,
                    ease: "none",
                    scrollTrigger: {
                        trigger: textRef.current,
                        start: "top 85%",
                        once: true, // Запуск анимации один раз
                    },
                }
            );
        }, 100); // Задержка на 100 мс

        return () => clearTimeout(timeout); // Очистка таймера при размонтировании компонента

    }, []);

    useEffect(() => {
        const timeout = setTimeout(() => {
            gsap.timeline({
                scrollTrigger: {
                    trigger: ".about_description",
                    start: "top 80%",
                    end: "top 30%",
                    markers: false,
                    once: true, // Заголовок анимируется один раз
                },
            }).from(".about-text", {
                y: 800,
                opacity: 0,
                duration: 1,
            });
        }, 100); // Задержка на 100 мс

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
        <div id={link} ref={intersectionRef} className="container lg:block about_wrapper py-14">
            <hr className="text-white-t mb-12" />
            <div className="about_head flex justify-between mb-12 overflow-y-hidden ">
                <p className="uppercase about-text text-h2 font-over text-gray100 max-lg:text-h3">{content.title}</p>
                <p className="uppercase about-text text-h2 font-over text-purple-b max-lg:text-h3">{content.main_text}</p>
            </div>
            <p ref={textRef} className="text-white-t uppercase font-bold text-a2 mb-10 about_description split-text max-lg:text-h3">
                {content.second_text}
            </p>
            <hr className="text-white-t" />
        </div>
    );
}

export default About;
