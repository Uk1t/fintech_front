"use client";
import React, { useState } from 'react';
import Image from "next/image";
import {API_URL} from "@/constants";
import {ReactSVG} from "react-svg";
import {useViewPortStore} from "@/app/store/store";

export function PeculiarityItem({ icon, title, description }) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const { isMobile } = useViewPortStore();

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <div>
            <div className="peculiarities relative flex flex-col justify-center items-center gap-4 self-center min-h-[350px] px-6 bg-dop-bg rounded-[48px]"
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{
                    background: isHovered
                        ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(1,70,249,0.5) 0%, rgba(134,2,249,0.1) 70%)`
                        : "rgb(27 26 26 / var(--tw-bg-opacity, 1))",
                }}
            >
                <div
                    className={'absolute left-0 top-0 w-[144px] h-[133px]'}
                    style={{
                        background: "url('/media/img/bg-left-top-apex.svg') left top/contain no-repeat",
                    }}
                >
                    <div className={`flex items-center justify-center w-20 h-20 rounded-full transition-all duration-300 ${
                            isHovered ? 'bg-purple-b text-white' : 'bg-white-t text-black'
                        }`}
                    >
                        <ReactSVG className={`${isMobile ? '' : 'svg-icon'}`} src={`${API_URL}/uploads/${icon}`} />
                    </div>
                </div>
                <div className={'self-start text-base lg:text-h3 font-medium'}>{title}</div>
                <div className={'text-sm lg:text-t2'}>{description}</div>
            </div>
        </div>
    );
}

export default PeculiarityItem;
