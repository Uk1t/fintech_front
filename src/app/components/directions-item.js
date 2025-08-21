'use client';

import React, { useState } from 'react';
import Button2 from "@/app/components/button2";
import {API_URL} from "@/constants";
import {usePopupCallback} from "@/app/store/store";
import {ReactSVG} from "react-svg";

// Динамический импорт react-svg


export function DirectionsItem({ title, text, icon }) {
    const {setShowPopupCallback} = usePopupCallback()
    const handleClick = () => {
        setShowPopupCallback(true);
    };
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <div
            className={`directionItem bg-dop-bg w-1/3 h-[515px] px-6 py-8 flex flex-col gap-6 max-lg:h-auto rounded-[48px] max-lg:w-full relative direction_item transition-all duration-300`}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                background: isHovered
                    ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(1,70,249,0.5) 0%, rgba(134,2,249,0.1) 70%)`
                    : "rgb(27 26 26 / var(--tw-bg-opacity, 1)) /* #1b1a1a */", // Исходный фон
            }}
        >
            <div className="diraction_round absolute -left-1 -top-1 w-[144px] h-[133px]"></div>
            <div className="round_item rounded-full absolute top-0 left-0 z-10 bg-white-t w-20 h-20 flex justify-center items-center">
                <ReactSVG className="svg-icon" src={`${API_URL}/uploads/${icon}`} />
            </div>
            <div className="text mt-24">
                <div className="text-xl lg:text-h2 font-over uppercase">
                    {title}
                </div>
                <div className="text-sm lg:text-base">{text}</div>
                <Button2 txt={'Написать нам'} onClick={handleClick} className="anim-btn"/>
            </div>

        </div>
    );
}

export default DirectionsItem;
