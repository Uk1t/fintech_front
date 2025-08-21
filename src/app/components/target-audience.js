"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { usePopupCallback, useViewPortStore } from "@/app/store/store";
import LazyLoad from "react-lazyload";

export const TargetAudience = ({ link, content }) => {
    const { isMobile } = useViewPortStore();
    const { setShowPopupCallback } = usePopupCallback();
    const handleClick = () => {
        setShowPopupCallback(true);
    };

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const textRef = useRef(null);
    const animatedTextRef = useRef(null);
    const canvasRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Анимация букв для "Мы создаём передовые решения..."
        if (textRef.current) {
            const splitText = new SplitType(textRef.current, { types: "words, chars" });

            gsap.fromTo(
                splitText.chars,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 0.02,
                    stagger: 0.025,
                    ease: "none",
                    scrollTrigger: {
                        trigger: textRef.current,
                        start: "top 85%",
                        once: true,
                    },
                }
            );
        }

        // Анимация справа налево для "Работая с нами..."
        if (animatedTextRef.current) {
            gsap.fromTo(
                animatedTextRef.current,
                { clipPath: "inset(0 0 0 100%)", opacity: 0, filter: "blur(10px)" },
                {
                    clipPath: "inset(0 0 0 0%)",
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 1.5,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: animatedTextRef.current,
                        start: "top 85%",
                        once: true,
                    },
                }
            );
        }

        // Инициализация Canvas для видео
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const video = videoRef.current;

        if (!canvas || !video) return;

        const renderFrame = () => {
            if (video.readyState === video.HAVE_ENOUGH_DATA) {
                canvas.width = video.videoWidth || 655; // Default width
                canvas.height = video.videoHeight || 412; // Default height
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            }
            requestAnimationFrame(renderFrame);
        };

        video.addEventListener("play", () => {
            renderFrame();
        });

        // Запуск видео на мобильных устройствах
        if (isMobile) {
            const handleTouchStart = () => {
                video.play().catch((error) => {
                    console.error("Ошибка воспроизведения видео:", error);
                });
            };
            document.addEventListener("touchstart", handleTouchStart, { once: true });
            return () => document.removeEventListener("touchstart", handleTouchStart);
        } else {
            video.play().catch((error) => {
                console.error("Ошибка воспроизведения видео:", error);
            });
        }
    }, [isMobile]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <div id={link} className="container py-8 lg:py-16">
            <div className="w-full py-8 pb-0 lg:py-16 text-white-t">
                <div
                    className="flex flex-wrap gap-6 w-full px-4 lg:px-0 bg-gradient-to-br from-dop-bg from-5% via-dop-bg via-50% to-blue-b rounded-tl-[48px] rounded-tr-[48px] rounded-br-[48px] rounded-bl-[48px] lg:rounded-bl-0 overflow-hidden"
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    style={{
                        background: isHovered
                            ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(1,70,249,0.5) 0%, rgba(134,2,249,0.1) 70%)`
                            : "rgb(27 26 26 / var(--tw-bg-opacity, 1))",
                    }}
                >
                    <div className="w-[459px] pl-6 pt-6">
                        {content.title}
                    </div>
                    <div ref={textRef}
                         className="animated_text w-full lg:w-[calc(100%-483px)] lg:pt-6 lg:pr-6 text-xl lg:text-a2 font-medium uppercase"
                    >
                        {content.main_text}
                    </div>
                    {!isMobile && (
                    <div className="relative w-full lg:w-[459px]">
                        <div
                            className="absolute left-0 bottom-0 w-[459px] h-[346px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:block after:w-12 after:h-12 after:bg-main-bg after:z-0">
                            <img src={"/media/img/bg-left-bottom-apex2.svg"}
                                 className="absolute left-0 bottom-0"
                                 alt="btn"
                                 loading="lazy"
                                 decoding="async"/>
                            <div className="absolute left-0 bottom-0 w-[346px] h-[238px] rounded-[48px] overflow-hidden">
                                <Image
                                    src="/media/img/bg-video2.png"
                                    alt="Video Poster"
                                    fill
                                    className="absolute inset-0 object-cover"
                                    priority
                                />
                                <LazyLoad offset={200}>
                                <video
                                    loop
                                    playsInline
                                    muted
                                    autoPlay
                                    poster="/media/img/bg-video2.png"
                                    className="absolute inset-0 w-full h-full object-cover rounded-[48px] z-10"
                                >
                                    <source src="/media/img/video3.mp4" type="video/mp4"/>
                                </video>
                                </LazyLoad>
                            </div>
                        </div>
                    </div>
                    )}
                    <div className="flex flex-col lg:gap-6 w-full lg:w-1/2 mt-0 lg:mt-16 ml-auto">
                        <div ref={animatedTextRef} className="text-base lg:text-t1 text_animated">
                            {content.second_text}
                        </div>
                        <button
                            type="button"
                            onClick={handleClick}
                            className="flex items-center justify-center gap-4 self-start w-full lg:w-auto mt-6 lg:mt-12 mb-8 lg:mb-16 !py-4 !px-8 bg-purple-b text-a1 text-white-t font-medium uppercase rounded-full anim-btn"
                        >
                            Узнать больше
                            <Image src={"/media/icons/arrow-btn.svg"} width={10} height={10} alt={"btn"} loading={"lazy"} decoding={"async"} />
                        </button>

                        {isMobile && (
                            <div className="relative w-[calc(100%+32px)] lg:w-[459px] -ml-4">
                                <div className="w-full">
                                    <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full object-cover z-20" />
                                    <video ref={videoRef}
                                        loop
                                        playsInline
                                        muted
                                        autoPlay
                                        poster="/media/img/bg-video2.png"
                                        className="w-full object-cover rounded-[48px] z-10 h-[238px]"
                                    >
                                        <source src="/media/img/video3.webm" type="video/webm"/>
                                    </video>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TargetAudience;
