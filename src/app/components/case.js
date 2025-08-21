"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useAnchorStore } from "@/app/store/store";
import { useIntersection } from "react-use";
import LazyLoad from "react-lazyload";

export function Case({ activeAnchor, link, content }) {
    const [playing, setPlaying] = useState(false);
    const [paused, setPaused] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const intersectionRef = useRef(null);
    const intersection = useIntersection(intersectionRef, { threshold: 0.4 });

    useEffect(() => {
        setIsMobile(window.innerWidth <= 1024);
    }, []);

    useEffect(() => {
        if (intersection?.isIntersecting && videoRef.current && !isMobile) {
            videoRef.current.play().catch((err) => console.error("Ошибка воспроизведения:", err));
            setPlaying(true);
            setPaused(false);
        }
    }, [intersection, isMobile]);

    useEffect(() => {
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

    const handlePlayStart = () => {
        if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play().then(() => {
                setPlaying(true);
                setPaused(false);
            }).catch((err) => console.error("Ошибка воспроизведения:", err));
        }
    };

    const togglePlayback = () => {
        if (videoRef.current) {
            if (videoRef.current.paused) {
                videoRef.current.play().catch((err) => console.error("Ошибка возобновления:", err));
                setPaused(false);
            } else {
                videoRef.current.pause();
                setPaused(true);
            }
        }
    };

    const setActiveAnchor = useAnchorStore((state) => state.setActiveAnchor);

    useEffect(() => {
        if (intersection?.isIntersecting) {
            setActiveAnchor(activeAnchor);
        }
    }, [activeAnchor, intersection?.isIntersecting]);
    useEffect(() => {
        const video = videoRef.current;
        const handleCanPlayThrough = () => {
            if (isMobile) {
                video.play().catch((error) => {
                    console.error("Ошибка воспроизведения видео:", error);
                });
            }
        };

        if (video) {
            video.addEventListener("canplaythrough", handleCanPlayThrough);
        }

        return () => {
            if (video) {
                video.removeEventListener("canplaythrough", handleCanPlayThrough);
            }
        };
    }, [isMobile]);

    return (
        <div id={link} ref={intersectionRef} className="container py-8 lg:py-0 text-white-t relative overflow-y-hidden">
            <div className="grid grid-cols-3 max-lg:flex max-lg:flex-col max-lg:left-0 max-lg:p-0 max-lg:gap-3 px-12 video_description justify-between absolute max-lg:relative top-10 max-lg:bottom-0 max-lg:top-auto left-10 z-10">
                <div className="flex max-lg:items-center justify-start gap-4 pb-14 ">
                    <Image src={'/media/icons/arrow-left.svg'} width={isMobile ? 13.5 : 27} height={isMobile ? 24 : 48} className="self-start" alt="arrow" loading="lazy" decoding="async"/>
                    <h2 className="-mb-2 text-xl lg:text-h2 text-white-t font-over">{content.title}</h2>
                    <Image src={'/media/icons/arrow-right.svg'} width={isMobile?13.5:27} height={isMobile?24:48} className="self-start" alt="arrow" loading="lazy" decoding="async" />
                </div>
                <div className="mt-6">{content.main_text}</div>
                <div>{content.second_text}</div>
            </div>

            {isMobile ? (
                <div className="relative w-full h-[400px]">
                    <canvas ref={canvasRef} className="w-full h-full rounded-2xl object-cover z-20" />
                    <video
                        ref={videoRef}
                        loop
                        playsInline
                        muted
                        autoPlay
                        style={{ display: "none" }}
                    >
                        <source src="/media/img/video4.webm" type="video/webm" />
                    </video>
                </div>

            ) : (

                <div className="relative">
                    <LazyLoad offset={200}>
                    <video ref={videoRef} onClick={togglePlayback} width="100%" height="auto" loop playsInline muted className="rounded-2xl cursor-pointer">
                        <source src="/media/img/video4.webm" type="video/webm" />
                    </video>
                    </LazyLoad>
                    {paused && (
                        <div onClick={handlePlayStart} className="absolute inset-0 flex justify-center items-center cursor-pointer bg-black bg-opacity-50">
                            <Image src="/media/icons/feature-icon.svg" alt="Play" width={128} height={128} className="cursor-pointer" />
                        </div>
                    )}

                </div>
            )}
        </div>
    );
}

export default Case;
