"use client";
import React, { useState } from 'react';
import Button2 from "@/app/components/button2";

export function FaqItem({ index, isActive, toggle, question, answer }) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <li
            onClick={toggle}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`flex flex-col text-white-t overflow-hidden bg-dop-bg p-6 text-t1 gap-6 
                ${isActive ? 'max-h-auto rounded-2xl' : 'max-h-24 rounded-[48px]'} transition-all duration-300`}
            style={{
                background: isHovered
                    ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(1,70,249,0.5) 0%, rgba(134,2,249,0.1) 70%)`
                    : "rgb(27 26 26 / var(--tw-bg-opacity, 1))"
            }}
        >
            <div className="title flex items-center justify-between max-lg:text-t3">
                <p className="uppercase">{question}</p>
                <div className="faqItem flex items-center gap-12">
                    <Button2 txt={''} arrow={isActive} />
                </div>
            </div>
            <p className="description text-t1 max-w-[70%] max-lg:text-t3">
                {answer}
            </p>
        </li>
    );
}

export default FaqItem;
