"use client";
import React, {useCallback, useEffect, useRef, useState} from "react";
import Image from "next/image";
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, EffectCreative, EffectFade, EffectFlip} from "swiper/modules";
import 'swiper/css/effect-fade';
import {useAnchorStore, usePopupCallback, useViewPortStore} from "@/app/store/store";
import {useIntersection} from "react-use";
import {gsap} from "gsap";
import {API_URL} from "@/constants";

const slidestest = [
    {
        ttl: 'Мы это:',
        txt: 'С нашими услугами ваш бизнес становится технологичным и устойчивым!',
        txt1: 'Ускорение цифровой трансформации',
        txt2: 'Внедряя блокчейн и DeFi, мы помогаем компаниям адаптироваться к современным требованиям.',
    },
    {
        ttl: 'Мы это:',
        txt: 'С нашими услугами ваш бизнес становится технологичным и устойчивым!',
        txt1: 'Ускорение цифровой трансформации',
        txt2: 'Внедряя блокчейн и DeFi, мы помогаем компаниям адаптироваться к современным требованиям.',
    },
    {
        ttl: 'Мы это:',
        txt: 'С нашими услугами ваш бизнес становится технологичным и устойчивым!',
        txt1: 'Ускорение цифровой трансформации',
        txt2: 'Внедряя блокчейн и DeFi, мы помогаем компаниям адаптироваться к современным требованиям.',
    }
]

export const FullSlider = ({activeAnchor, link}) => {
    const [slides, setSlides] = useState([]);
    const {setShowPopupCallback} = usePopupCallback()
    useEffect(() => {
        const fetchSlidesMain = async () => {
            try {
                const response = await fetch(`${API_URL}/mainslides`);
                if (!response.ok) {
                    console.log(response);
                } else {
                    const result = await response.json();

                    setSlides(result); // Должен быть массив
                }


            } catch (error) {
                console.error("Ошибка загрузки отзывов:", error);
            }
        };

        fetchSlidesMain();
    }, []);
    const {isMobile} = useViewPortStore();
    const handleClick = () => {
        setShowPopupCallback(true);
    };

    const setActiveAnchor = useAnchorStore((state) => state.setActiveAnchor);
    const intersectionRef = React.useRef(null);
    const intersection = useIntersection(intersectionRef, {
        threshold: 0.4
    });

    useEffect(() => {
        if (intersection?.isIntersecting) {
            setActiveAnchor(activeAnchor);
        }
    }, [activeAnchor, intersection?.isIntersecting])

    const [activeIndex, setActiveIndex] = useState(0);
    // const handleSlideChange = (swiper) => {
    //     setActiveIndex(swiper.realIndex);
    // }
    // const timeline = gsap.timeline()
    // useEffect(() => {
    //     console.log(`Текущий слайд: ${activeIndex}`);
    //     // timeline.current.clear();
    //     // setTimeout(() => {
    //     // timeline.from(".svg-clip-mask1", {
    //     //     y: 400,
    //     //     opacity: 0,
    //     //     ease: 'linear',
    //     //     duration: 2,
    //     //     // stagger: 0,
    //     //     delay: 0.5
    //     // })
    //     // timeline.from(".an15x", {
    //     //     y: 800,
    //     //     opacity: 0,
    //     //     ease: 'linear',
    //     //     duration: 1.5,
    //     //     // stagger: 0,
    //     //     delay: 0.5
    //     // }, 0)
    //     // timeline.from(".an2x", {
    //     //     y: 800,
    //     //     opacity: 0,
    //     //     ease: 'linear',
    //     //     duration: 1,
    //     //     // stagger: 0,
    //     //     delay: 0.5
    //     // }, 0)
    //     // },300);
    //     // timeline.current.play();
    // }, [activeIndex]);



    return (
        <div id={link} className={'container flex gap-3 my-16'} ref={intersectionRef}>
            <Image src={'/media/icons/arrow-left.svg'}
                   width={isMobile ? 0 : 67}
                   height={isMobile ? 24 : 48}
                   alt="arrow"
                   loading="lazy"
                   decoding="async"/>
            <Swiper
                grabCursor={true}
                effect={'creative'}
                creativeEffect={{
                    prev: {
                        shadow: true,
                        translate: [0, 0, -400],
                    },
                    next: {
                        translate: ['100%', 0, 0],
                    },
                }}
                speed={1500}
                modules={[EffectCreative,Autoplay]}
                autoplay={{
                    delay: 7000,
                }}
                className="mySwiper"
                loop={true}
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className={`flex flex-col lg:flex-row items-center w-full slide-${index + 1} rounded-[48px] overflow-hidden`}>
                            <div className="flex flex-col w-full lg:w-1/2 py-6 lg:py-12 pl-4 lg:pl-6 pr-4 lg:pr-16">
                                <div className="flex items-center justify-center gap-4 pb-14">
                                    <Image src={'/media/icons/arrow-left.svg'}
                                           width={isMobile ? 13.5 : 27}
                                           height={isMobile ? 24 : 48}
                                           alt="arrow"
                                           loading="lazy"
                                           decoding="async"/>
                                    <h2 className="-mb-2 text-xl lg:text-h2 font-over">{slide.ttl}</h2>
                                    <Image src={'/media/icons/arrow-right.svg'}
                                           width={isMobile ? 13.5 : 27}
                                           height={isMobile ? 24 : 48}
                                           alt="arrow"
                                           loading="lazy"
                                           decoding="async"/>
                                </div>
                                <div className="text-base lg:text-t1 text-center">{slide.txt}</div>
                                <div className="w-full h-px lg:h-[3px] my-8 lg:my-16 bg-blue-b"></div>
                                <div className="mb-4 lg:text-h3 text-center font-medium">{slide.txt1}</div>
                                <div className="mb-16 text-sm lg:text-t2 text-center">{slide.txt2}</div>
                                {!isMobile && (
                                    <button type="button"
                                            className="flex items-center gap-4 self-start mx-auto mt-12 py-4 px-8 bg-purple-b text-a1 text-white-t font-medium uppercase rounded-full anim-btn"
                                            onClick={handleClick}>
                                        Узнать подробнее
                                        <Image src={'/media/icons/arrow-btn.svg'}
                                               width={10} height={10}
                                               alt="btn"
                                               loading="lazy"
                                               decoding="async"/>
                                    </button>
                                )}
                            </div>
                            <div className="w-full lg:w-1/2">
                                <picture className="block h-[434px] lg:h-[700px] overflow-hidden">
                                    <Image src={`${API_URL}/uploads/${slide.img}`}
                                           width={700}
                                           height={700}
                                           alt={`slide - ${index + 1}`}
                                           className="w-full h-full object-cover rounded-[48px] svg-clip-mask1"
                                           loading="lazy"
                                           decoding="async"
                                           quality={75}/>
                                    {/*<svg width="0" height="0">*/}
                                    {/*    <defs>*/}
                                    {/*        <clipPath id="mask1">*/}
                                    {/*            <path className="an15x" fill="blue"*/}
                                    {/*                  d="M250 210C250 227.673 235.673 242 218 242H128C110.327 242 96 227.673 96 210V31C96 13.3269 110.327 -1 128 -1H218C235.673 -1 250 13.3269 250 31V210Z"/>*/}
                                    {/*            <path className="an2x" fill="red"*/}
                                    {/*                  d="M794 678C794 695.673 779.673 710 762 710H711C693.327 710 679 695.673 679 678V537C679 519.327 693.327 505 711 505H762C779.673 505 794 519.327 794 537V678Z"/>*/}
                                    {/*            <path className="an2x" fill="red"*/}
                                    {/*                  d="M106 288C106 296.837 98.837 304 90 304H67C58.1634 304 51 296.837 51 288V239C51 230.163 58.1635 223 67 223H90C98.837 223 106 230.163 106 239V288Z"/>*/}
                                    {/*            <path className="an2x" fill="red"*/}
                                    {/*                  d="M706 1321C706 1329.84 698.837 1337 690 1337H667C658.163 1337 651 1329.84 651 1321V1272C651 1263.16 658.163 1256 667 1256H690C698.837 1256 706 1263.16 706 1272V1321Z"/>*/}
                                    {/*            <path className="an2x" fill="red"*/}
                                    {/*                  d="M794 964C794 972.84 786.837 980 778 980H755C746.163 980 739 972.84 739 964V915C739 906.163 746.163 899 755 899H778C786.837 899 794 906.163 794 915V964Z"/>*/}
                                    {/*            <path className="an2x" fill="red"*/}
                                    {/*                  d="M179 1271.7C179 1285.12 168.19 1296 154.855 1296H120.145C106.81 1296 96 1285.12 96 1271.7V1197.3C96 1183.88 106.81 1173 120.145 1173H154.855C168.19 1173 179 1183.88 179 1197.3V1271.7Z"/>*/}
                                    {/*            <path className="an2x" fill="red"*/}
                                    {/*                  d="M395 997.7C395 1011.12 384.19 1022 370.855 1022H336.145C322.81 1022 312 1011.12 312 997.7V923.296C312 909.878 322.81 899 336.145 899H370.855C384.19 899 395 909.878 395 923.296V997.7Z"/>*/}
                                    {/*            <path className="an2x" fill="red"*/}
                                    {/*                  d="M439.296 1368C425.878 1368 415 1357.19 415 1343.85V1309.15C415 1295.81 425.878 1285 439.296 1285H513.704C527.122 1285 538 1295.81 538 1309.15V1343.85C538 1357.19 527.122 1368 513.704 1368H439.296Z"/>*/}
                                    {/*            <path className="an15x" fill="blue"*/}
                                    {/*                  d="M181 612C181 629.673 166.673 644 149 644H82C64.3269 644 50 629.673 50 612V447C50 429.327 64.3269 415 82 415H149C166.673 415 181 429.327 181 447V612Z"/>*/}
                                    {/*            <path className="an1x" fill="white"*/}
                                    {/*                  d="M696 867C696 884.673 681.673 899 664 899H451C433.327 899 419 884.673 419 867V722C419 704.327 433.327 690 451 690H664C681.673 690 696 704.327 696 722V867Z"/>*/}
                                    {/*            <path className="an15x" fill="blue"*/}
                                    {/*                  d="M422 1273.8C422 1286.06 413.104 1296 402.13 1296H269.87C258.896 1296 250 1286.06 250 1273.8V1173.2C250 1160.94 258.896 1151 269.87 1151H402.13C413.104 1151 422 1160.94 422 1173.2V1273.8Z"/>*/}
                                    {/*            <path className="an15x" fill="blue"*/}
                                    {/*                  d="M247 848C247 865.673 232.673 880 215 880H82C64.3269 880 50 865.673 50 848V722C50 704.327 64.3269 690 82 690H215C232.673 690 247 704.327 247 722V848Z"/>*/}
                                    {/*            <path className="an1x" fill="white"*/}
                                    {/*                  d="M433 682C433 699.673 418.673 714 401 714H265C247.327 714 233 699.673 233 682V254C233 236.327 247.327 222 265 222H401C418.673 222 433 236.327 433 254V682Z"/>*/}
                                    {/*            <path className="an1x" fill="white"*/}
                                    {/*                  d="M422 32.8219V218.155C422 235.178 435.751 248.977 452.714 248.977H489.801C506.764 248.977 520.515 262.777 520.515 279.799V498.233C520.515 515.255 534.267 529.055 551.23 529.055H661.571C678.534 529.055 692.286 515.255 692.286 498.233V32.8219C692.286 15.7995 678.534 2 661.571 2H452.714C435.751 2 422 15.7995 422 32.8219Z"/>*/}
                                    {/*            <path className="an15x" fill="blue"*/}
                                    {/*                  d="M297 1006H82C64.3269 1006 50 1020.33 50 1038V1083C50 1100.67 64.3269 1115 82 1115H297C314.673 1115 329 1100.67 329 1083V1038C329 1020.33 314.673 1006 297 1006Z"/>*/}
                                    {/*            <path className="an15x" fill="blue"*/}
                                    {/*                  d="M647 970H557C539.327 970 525 984.327 525 1002V1120C525 1137.67 539.327 1152 557 1152H647C664.673 1152 679 1137.67 679 1120V1002C679 984.327 664.673 970 647 970Z"/>*/}
                                    {/*        </clipPath>*/}
                                    {/*    </defs>*/}
                                    {/*</svg>*/}
                                </picture>
                                {isMobile && (
                                    <div className="px-4">
                                        <button type="button"
                                                className="flex items-center gap-4 self-start w-full mt-8 mb-6 bg-purple-b text-a1 text-white-t font-medium uppercase rounded-full anim-btn"
                                                onClick={handleClick}>
                                            Узнать подробнее
                                            <Image src={'/media/icons/arrow-btn.svg'}
                                                   width={10} height={10}
                                                   alt="btn"
                                                   loading="lazy"
                                                   decoding="async"/>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <Image src={'/media/icons/arrow-right.svg'}
                   width={isMobile ? 0 : 67}
                   height={isMobile ? 24 : 48}
                   alt="arrow"
                   loading="lazy"
                   decoding="async"/>
        </div>
    )
}

export default FullSlider