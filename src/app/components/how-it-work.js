"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Image from 'next/image';
import { HowItWorkItem } from "@/app/components";
import {useAnchorStore, useViewPortStore} from "@/app/store/store";
import React, { useLayoutEffect } from "react";
import { useIntersection } from "react-use";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        title: 'Анализ потребностей',
        description: 'Мы изучаем ваши бизнес-цели и определяем, как блокчейн и DeFi могут их реализовать.',
        index: '01'
    },
    {
        title: 'Разработка стратегии',
        description: 'Создаем детальный план внедрения решений, учитывая все технологические и бизнес-аспекты.',
        index: '02'
    },
    {
        title: 'Разработка и интеграция',
        description: 'Реализуем разработку, интеграцию и тестирование решений для достижения поставленных целей.',
        index: '03'
    },
    {
        title: 'Запуск и поддержка',
        description: 'Обеспечиваем успешный запуск и дальнейшую поддержку для устойчивого развития вашего проекта.',
        index: '04'
    }
];

export const HowItWork = ({ activeAnchor,link,content, slides }) => {
    const {isMobile} = useViewPortStore();
    const setActiveAnchor = useAnchorStore((state) => state.setActiveAnchor);
    const intersectionRef = React.useRef(null);
    const intersection = useIntersection(intersectionRef, { threshold: 0.4 });

    React.useEffect(() => {
        if (intersection?.isIntersecting) {
            setActiveAnchor(activeAnchor);
        }
    }, [activeAnchor, intersection?.isIntersecting]);

    useLayoutEffect(() => {
        // Анимация для слайдов
        gsap.fromTo(
            '.how_work_slider .swiper-slide',
            { opacity: 0, y: 100 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.3, // Задержка между появлением элементов
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.how_work_slider',
                    start: 'top 80%',
                    end: 'top 60%',
                    scrub: true
                }
            }
        );

        // Анимация для текста
        gsap.fromTo(
            '.how_it_works_text',
            { opacity: 0, y: 100 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 0.5, // Немного задерживаем анимацию
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.how_it_works_text',
                    start: 'top 80%',
                    end: 'top 60%',
                    scrub: true
                }
            }
        );
    }, []);

    return (
        <div id={link} className="container" ref={intersectionRef}>
            <div className="w-full py-8 lg:py-16 text-white-t rounded-[48px]">
                <div className="flex items-center justify-center gap-4 pb-12">
                    <Image src={'/media/icons/arrow-left.svg'}
                           width={isMobile?13.5:27}
                           height={isMobile?24:48}
                           alt="arrow"
                           loading="lazy"
                           decoding="async" />
                    <h2 className="-mb-2 text-xl lg:text-h2 text-white-t font-over">{content.title}</h2>
                    <Image src={'/media/icons/arrow-right.svg'}
                           width={isMobile?13.5:27}
                           height={isMobile?24:48}
                           alt="arrow"
                           loading="lazy"
                           decoding="async" />
                </div>
                <div className="max-w-[800px] w-full mx-auto mb-16 text-base lg:text-t1 text-center how_it_works_text">
                    {content.main_text}
                </div>
                <Swiper
                    modules={[Pagination]}
                    spaceBetween={20}
                    slidesPerView={1}
                    breakpoints={{
                        800: {
                            slidesPerView: 2,
                        },
                        1450: {
                            slidesPerView: 4,
                        },
                    }}
                    pagination={{ clickable: true }}
                    className="how_work_slider px-6 !pb-8 lg:!pb-0"
                >
                    {slides.map((step, index) => (
                        <SwiperSlide key={index}>
                            <HowItWorkItem title={step.title} index={index+1} description={step.main_text} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default HowItWork;
