"use client"
import React, {useState} from 'react';
import Image from "next/image";

export function HowItWorkItem({title, description, index}) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    return (
        <div
            className={`relative flex flex-col ${index % 2 === 0 ? 'justify-end' : 'justify-start'} h-[298.2px] lg:!h-[505px]`}>
            <div className="relative flex flex-col self-start min-h-[280px] p-6 bg-dop-bg rounded-[48px]"
                 onMouseMove={handleMouseMove}
                 onMouseEnter={() => setIsHovered(true)}
                 onMouseLeave={() => setIsHovered(false)}
                 style={{
                     background: isHovered
                         ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(1,70,249,0.5) 0%, rgba(134,2,249,0.1) 70%)`
                         : "rgb(27 26 26 / var(--tw-bg-opacity, 1)) /* #1b1a1a */", // Исходный фон
                 }}>
                <div className="text-h3 text-white-t font-medium">{title}</div>
                <div className="mt-2 text-t2 text-white-t">{description}</div>
                <img src={'/media/icons/arrow-purple.svg'} className="absolute right-6 top-7"
                     alt="arrow" loading="lazy" decoding="async"/>
            </div>
            <div className={`w-full ${index % 2 === 0 ? '' : 'mt-auto'} text-t3 text-left`}>0{index}</div>
        </div>
    );
}

export default HowItWorkItem;