"use client";

import Image from "next/image";
import { TeamItem } from "@/app/components";
import React, { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { API_URL } from "@/constants";

// Импорт Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {useViewPortStore} from "@/app/store/store";

export function Team({ link }) {
    const {isMobile} = useViewPortStore();
    const [teamList, setTeamList] = useState([]);

    useEffect(() => {
        const getTeamList = async () => {
            try {
                const response = await fetch(`${API_URL}/team`,{
                    cache: 'force-cache',
                    next: { revalidate: 3600 }});
                const data = await response.json();
                setTeamList(data);
            } catch (error) {
                console.log(error);
            }
        };
        getTeamList();
    }, []);

    useEffect(() => {
        const timeout = setTimeout(() => {
            gsap.registerPlugin(ScrollTrigger);

            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: ".team_wrapper",
                    scrub: true,
                    start: "top 70%",
                    end: "top 20%",
                    markers: false,
                },
            });

            timeline
                .from(".team_photo", { x: -300, opacity: 0, duration: 1 })
                .from(".team_name", { y: 100, opacity: 0, duration: 0.5 });
        }, 100);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <div id={link} className="container team_wrapper py-8 lg:py-16">
            <div className="flex items-center justify-center gap-4 py-3">
                <Image src={'/media/icons/arrow-left.svg'}
                       width={isMobile ? 13.5 : 27}
                       height={isMobile ? 24 : 48}
                       alt="arrow"
                       loading="lazy"
                       decoding="async"/>
                <h2 className="-mb-2 text-xl lg:text-h2 text-white-t font-over">Команда</h2>
                <Image src={'/media/icons/arrow-right.svg'}
                       width={isMobile ? 13.5 : 27}
                       height={isMobile ? 24 : 48}
                       alt="arrow"
                       loading="lazy"
                       decoding="async"/>
            </div>

            <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={4}
                pagination={isMobile}
                autoplay={false}
                breakpoints={{
                    1024: { slidesPerView: 4 },
                    768: { slidesPerView: 1 },
                    480: { slidesPerView: 1,
                        centeredSlides: true},
                    200: { slidesPerView: 1, centeredSlides: true },
                }}
            >
                {teamList.map((item, index) => (
                    <SwiperSlide key={index}>
                        <TeamItem
                            name={item.name}
                            photo={`${API_URL}/uploads/${item.photo}`}
                            description={item.descriptions}
                            linkName={item.position}
                            link={"/"}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default Team;
