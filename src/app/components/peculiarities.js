"use client";
import React, { useEffect, useRef } from "react";
import { useIntersection } from "react-use";
import { useAnchorStore, usePopupCallback, useViewPortStore } from "@/app/store/store";
import Image from "next/image";
import PeculiarityItem from "@/app/components/peculiarity-item";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import LazyLoad from "react-lazyload";

export const Peculiarities = ({ activeAnchor, link, content, slides }) => {
    const { isMobile } = useViewPortStore();
    gsap.registerPlugin(ScrollTrigger);

    const textRef = useRef(null);
    const itemsRef = useRef([]);
    const canvasRef = useRef(null);
    const videoRef = useRef(null);
    const { setShowPopupCallback } = usePopupCallback();
    const setActiveAnchor = useAnchorStore((state) => state.setActiveAnchor);
    const intersectionRef = useRef(null);
    const intersection = useIntersection(intersectionRef, { threshold: 0.4 });

    useEffect(() => {
        if (!textRef.current) return;
        const splitText = new SplitType(textRef.current, { types: "words, chars" });
        gsap.fromTo(
            splitText.chars,
            { opacity: 0 },
            {
                opacity: 1,
                duration: 0.05,
                stagger: 0.05,
                ease: "none",
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 85%",
                    once: true,
                },
            }
        );
    }, []);

    useEffect(() => {
        const timeout = setTimeout(() => {
            itemsRef.current.forEach((item, index) => {
                if (!item) return;
                gsap.from(item, {
                    y: 100,
                    opacity: 0,
                    duration: 1.2,
                    delay: index * 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: item,
                        start: "top 85%",
                        once: true,
                    },
                });
            });
        }, 100);
        return () => clearTimeout(timeout);
    }, []);

    useEffect(() => {
        // Инициализация Canvas для видео
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const video = videoRef.current;

        if (!canvas || !video) return;

        const renderFrame = () => {
            if (video.readyState === video.HAVE_ENOUGH_DATA) {
                canvas.width = video.videoWidth || window.innerWidth; // Адаптивная ширина
                canvas.height = video.videoHeight || (window.innerWidth / 16) * 9; // Соотношение сторон 16:9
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

    useEffect(() => {
        if (intersection?.isIntersecting) {
            setActiveAnchor(activeAnchor);
        }
    }, [activeAnchor, intersection?.isIntersecting]);

    const handleClick = () => {
        setShowPopupCallback(true);
    };

    return (
        <div id={link} ref={intersectionRef} className="container grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 py-16 text-white-t rounded-[48px]">
            <div className="lg:min-h-[350px] lg:col-span-2 text-white-t">
                <div className="flex items-center justify-center lg:justify-start gap-4 pb-12">
                    <Image src="/media/icons/arrow-left.svg" width={isMobile ? 13.5 : 27} height={isMobile ? 24 : 48} alt="arrow" loading="lazy" decoding="async" />
                    <h2 className="-mb-2 text-xl lg:text-h2 text-white-t font-over">Особенности</h2>
                    <Image src="/media/icons/arrow-right.svg" width={isMobile ? 13.5 : 27} height={isMobile ? 24 : 48} alt="arrow" loading="lazy" decoding="async" />
                </div>
                <div ref={textRef} className="text-base lg:text-t1 text-center lg:text-left">
                    {content.main_text}
                </div>
            </div>

            {isMobile ? (
                <Swiper modules={[Pagination]} loop={true} slidesPerView={1} spaceBetween={0} pagination={true} className="w-full">
                    <>
                        {slides.map((slide, index) => (
                            <SwiperSlide key={index}>
                                <div className="w-full">
                                    <div ref={(el) => (itemsRef.current[index] = el)} className={`peculiarity_item_${index + 1}`}>
                                        <PeculiarityItem title={slide.title} icon={slide.icon || ""} description={slide.main_text || "Описание не предоставлено."} />
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                        <SwiperSlide>
                            <div className="relative col-span-2 h-[350px] rounded-tl-[48px] rounded-tr-[48px] rounded-br-[48px] overflow-hidden">
                                <div className="relative w-full h-full">
                                    {/* Canvas для рендеринга видео */}
                                    <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full object-cover z-20" />
                                    {/* Скрытое видео */}
                                    <video ref={videoRef} loop playsInline muted autoPlay style={{ display: "none" }}>
                                        <source src="/media/img/video2.webm" type="video/webm" />
                                    </video>
                                </div>
                                <div
                                    className="absolute z-30 -left-px -bottom-px flex flex-col justify-end w-[320px] h-[100px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:block after:w-12 after:h-12 after:bg-main-bg after:z-0"
                                    style={{ background: "url('/media/img/bg-left-bottom-apex.svg') left bottom/contain no-repeat" }}
                                >
                                    <button
                                        type="button"
                                        onClick={handleClick}
                                        className="relative z-10 flex items-center gap-4 self-start ml-1 mb-1 !py-3.5 !px-8 bg-purple-b text-a1 text-white-t font-medium uppercase rounded-full anim-btn"
                                    >
                                        Заказать звонок
                                        <Image src="/media/icons/arrow-btn.svg" width={10} height={10} alt="btn" loading="lazy" decoding="async" />
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>
                    </>
                </Swiper>
            ) : (
                <>
                    {slides.map((slide, index) => (
                        <div ref={(el) => (itemsRef.current[index] = el)} key={index} className={`peculiarity_item_${index + 1}`}>
                            <PeculiarityItem title={slide.title} icon={slide.icon || ""} description={slide.main_text || "Описание не предоставлено."} />
                        </div>
                    ))}
                    <div
                        className="relative col-span-2 h-[350px] rounded-tl-[48px] rounded-tr-[48px] rounded-br-[48px] overflow-hidden">
                        <div className="relative w-full h-full">
                            <Image
                                src="/media/img/bg-video.png"
                                alt="Video Poster"
                                layout="fill"
                                objectFit="cover"
                                className="absolute top-0 left-0 w-full h-full z-10"
                                priority
                            />
                            <LazyLoad offset={200}>
                                <video
                                    loop
                                    playsInline
                                    muted
                                    autoPlay
                                    className="w-full h-full object-cover relative z-20"
                                    onLoadedData={(e) => e.currentTarget.previousSibling?.remove()} // Удаляем постер после загрузки видео
                                >
                                    <source src="/media/img/video2.mp4" type="video/mp4"/>
                                </video>
                            </LazyLoad>
                        </div>
                        <div
                            className="absolute -left-px -bottom-px flex flex-col z-20 justify-end w-[320px] h-[100px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:block after:w-12 after:h-12 after:bg-main-bg after:z-0"
                            style={{background: "url('/media/img/bg-left-bottom-apex.svg') left bottom/contain no-repeat"}}
                        >
                            <button
                                type="button"
                                onClick={handleClick}
                                className="relative z-20 flex items-center gap-4 self-start ml-1 mb-1 !py-3.5 !px-8 bg-purple-b text-a1 text-white-t font-medium uppercase rounded-full anim-btn"
                            >
                                Заказать звонок
                                <Image src="/media/icons/arrow-btn.svg" width={10} height={10} alt="btn" loading="lazy"
                                       decoding="async"/>
                            </button>
                        </div>
                    </div>
                </>
                )}
        </div>
    );
};

export default Peculiarities;