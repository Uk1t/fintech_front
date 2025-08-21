'use client';

import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import RevItem from "@/app/components/rev-item";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { gsap } from "gsap";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {useAnchorStore, useViewPortStore} from "@/app/store/store";
import { useIntersection } from "react-use";
import { API_URL } from "@/constants";
import Image from "next/image";

export function Reviews({ activeAnchor, link,content }) {
    const {isMobile} = useViewPortStore();
    gsap.registerPlugin(ScrollTrigger);
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const response = await fetch(`${API_URL}/reviews`,{
                    cache: 'force-cache',
                    next: { revalidate: 3600 }});
                const result = await response.json();
                // console.log(result); // Что здесь?
                setReviews(result); // Должен быть массив

            } catch (error) {
                console.error("Ошибка загрузки отзывов:", error);
            }
        };

        fetchReviews();
    }, []);

    useEffect(() => {
        const timeout = setTimeout(() => {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: ".Reviews",
                    scrub: true,
                    start: "top 90%",
                    end: "top 20%",
                    markers: false,
                },
            });

            timeline
                .from('.rev_title', {
                    y: 400,
                    opacity: 0,
                    duration: 3,
                })
                .from(".text-slide-up", {
                    y: 400,
                    opacity: 0,
                    duration: 3,
                })
                .from(".RevSwiper", {
                    x: 500,
                    opacity: 0,
                    duration: 6,
                });
        }, 100); // Задержка на 100 мс для стабильности

        return () => clearTimeout(timeout); // Очистка таймера при размонтировании компонента
    }, []);

    const setActiveAnchor = useAnchorStore((state) => state.setActiveAnchor);
    const intersectionRef = React.useRef(null);
    const intersection = useIntersection(intersectionRef, {
        threshold: 0.4
    });

    React.useEffect(() => {
        if (intersection?.isIntersecting) {
            setActiveAnchor(activeAnchor);
        }
    }, [activeAnchor, intersection?.isIntersecting])

    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <div id={link}
             className="Reviews container py-16 max-lg:py-0 lg:flex flex-col justify-center items-center overflow-hidden"
             ref={intersectionRef}>
            <div className="rev_text flex flex-col items-center text-white-t overflow-y-hidden max-w-4xl mb-16">
                <div className="flex items-center justify-center gap-4 pb-14">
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
                <div className="text-base lg:text-t1 text-center text-slide-up">
                    {content.main_text}
                </div>
            </div>

            <Swiper
                slidesPerView={2}
                spaceBetween={10}
                autoHeight={true}
                pagination={{type: 'fraction'}}
                navigation={{
                    prevEl: prevRef.current,
                    nextEl: nextRef.current,
                }}
                onInit={(swiper) => {
                    // Привязываем кастомные кнопки после инициализации Swiper
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                    swiper.navigation.init();
                    swiper.navigation.update();
                }}
                modules={[Pagination, Navigation]}
                breakpoints={{
                    1024: {
                        slidesPerView: 2,
                        pagination: {
                            type: 'fraction',
                            clickable: true,
                            formatFractionCurrent: (number) => String(number).padStart(2, '0'),
                            formatFractionTotal: (number) => String(number).padStart(2, '0'),
                        }
                    },
                    768: {
                        slidesPerView: 1,
                        pagination: {
                            type: 'bullets',
                            clickable: true
                        }
                    },
                    480: {
                        slidesPerView: 1,
                        centeredSlides: true,
                        navigation: false,
                        pagination: {
                            type: 'bullets',
                            clickable: true
                        }
                    },
                    200: {
                        slidesPerView: 1,
                        centeredSlides: true,
                        pagination: {
                            type: 'bullets',
                            clickable: true
                        }
                    },
                }}
                className="RevSwiper w-full !h-96 !p-2"
            >
                {reviews.map((review) => (
                    <SwiperSlide key={review.id}>
                        <RevItem review={review}/>
                    </SwiperSlide>
                ))}
                <button
                    ref={prevRef}
                    className="hidden lg:block absolute bottom-6 left-1/2 -translate-x-[4.75rem] z-10 transform text-white"
                    aria-label="Предыдущий слайд"
                >
                    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.6589 1.84131L2.50024 11.9999M2.50024 11.9999L12.4636 21.9633M2.50024 11.9999L22.6222 11.8046" stroke="#9A36FF" strokeWidth="1.5" strokeLinecap="square"/>
                    </svg>
                </button>

                <button
                    ref={nextRef}
                    className="hidden lg:block absolute bottom-6 left-1/2 translate-x-[3rem] z-10 transform text-white"
                    aria-label="Следующий слайд"
                >
                    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.4999 2L22.6842 12.1843M22.6842 12.1843L12.6958 22.1727M22.6842 12.1843L2.51147 11.9884" stroke="#9A36FF" strokeWidth="1.5" strokeLinecap="square"/>
                    </svg>
                </button>
            </Swiper>
        </div>
    );
}

export default Reviews;
