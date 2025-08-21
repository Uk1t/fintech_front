"use client";
import Tag from "@/app/components/tag";
import Button2 from "@/app/components/button2";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useViewPortStore } from "@/app/store/store";
import { usePopupCallback } from "@/app/store/store";
import Image from "next/image";

export const TopScreen = ({ link, content }) => {
    const { isMobile } = useViewPortStore();
    gsap.registerPlugin(ScrollTrigger);

    const { setShowPopupCallback } = usePopupCallback();

    const textRefs = useRef([]);
    const canvasRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        // Анимация текста
        textRefs.current.forEach((el) => {
            gsap.fromTo(
                el,
                {
                    clipPath: "inset(0 0 0 100%)", // Начинаем с правого края
                    opacity: 0,
                    filter: "blur(10px)",
                },
                {
                    clipPath: "inset(0 0 0 0%)", // Открываем слева
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 1.5,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 90%",
                        once: true,
                    },
                }
            );
        });

        // Инициализация Canvas для видео
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const video = videoRef.current;

        if (!video || !canvas) return;

        const renderFrame = () => {
            if (video.readyState === video.HAVE_ENOUGH_DATA) {
                // Установка размеров canvas
                canvas.width = video.videoWidth || window.innerWidth; // Адаптивная ширина
                canvas.height = video.videoHeight || (window.innerWidth / 16) * 9; // Соотношение сторон 16:9

                // Рисуем текущий кадр видео на canvas
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            }
            requestAnimationFrame(renderFrame);
        };

        // Запуск рендеринга при воспроизведении видео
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

    const handleClick = () => {
        setShowPopupCallback(true);
    };

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const apexBottomRight = isMobile ? "/media/img/bg-video-top-m.png" : "/media/img/main_bg.png";

    return (
        <div id={link} className="container">
            <div
                className="flex flex-col lg:flex-row gap-6 w-full px-4 py-6 lg:p-6 bg-dop-bg text-white-t rounded-[48px]"
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{
                    background: isHovered
                        ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(1,70,249,0.5) 0%, rgba(134,2,249,0.1) 70%)`
                        : "rgb(27 26 26 / var(--tw-bg-opacity, 1))",
                }}
            >
                <div className="w-full lg:w-1/2">
                    <div className="flex gap-3">
                        <Tag txt="Web-3" />
                        <Tag txt="Defi" />
                        <Tag txt="Образование" />
                    </div>
                    <h1 className="my-8 text-t1 lg:text-[3.3rem] font-over font-medium">{content.title}</h1>
                    <div ref={(el) => (textRefs.current[0] = el)} className="animate_text max-w-[80%] text-base lg:text-t1">
                        {content.main_text}
                    </div>
                    <Button2
                        txt="Оставить заявку"
                        className="w-full lg:w-auto justify-center anim-btn"
                        onClick={handleClick}
                    />
                </div>
                <div className="relative flex flex-row lg:flex-col w-full lg:w-1/2 pt-6">
                    <div ref={(el) => (textRefs.current[1] = el)} className="w-1/2 lg:w-full text-xs lg:text-t1 animate_text">
                        {content.second_text}
                    </div>
                    <div
                        className="absolute lg:static -right-4 lg:right-0 lg:translate-y-6 -bottom-6 w-[60%] lg:w-[calc(100%+128px)] h-[170px] lg:h-[500px] -ml-[104px] pl-4 flex justify-end items-end"
                        style={{ background: `url(${apexBottomRight}) right bottom/cover no-repeat` }}
                    >
                        <div className="relative w-[160px] lg:w-[655px] 2xl:w-[730px] h-[138px] lg:h-[412px] 2xl:h-[470px] rounded-[48px] overflow-hidden">
                            {/* Canvas для рендеринга видео */}
                            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover z-20" />
                            {/* Скрытое видео */}
                            <video
                                ref={videoRef}
                                loop
                                playsInline
                                muted
                                autoPlay
                                style={{ display: "none" }}
                            >
                                <source src="/media/img/video1.webm" type="video/webm" />
                            </video>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopScreen;