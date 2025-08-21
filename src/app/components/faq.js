"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import FaqItem from "@/app/components/faq-item";
import {API_URL} from "@/constants";
import {useViewPortStore} from "@/app/store/store";

export function Faq({link,content}) {
    const {isMobile} = useViewPortStore();
    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [faqData, setFaqData] = useState({});

    useEffect(() => {
        const fetchFaq = async () => {
            try {
                const response = await fetch(`${API_URL}/faq-category/grouped`,{
                    cache: 'force-cache',
                    next: { revalidate: 3600 }});
                const result = await response.json();

                setFaqData(result);

                // Устанавливаем первую категорию по умолчанию
                const firstCategory = Object.keys(result)[0];
                if (firstCategory) {
                    setSelectedCategory(firstCategory);
                }
            } catch (error) {
                console.log("Ошибка при загрузке FAQ:", error);
            }
        };

        fetchFaq();
    }, []);

    useEffect(() => {
        setActiveIndex(0);
    }, [selectedCategory]);

    const toggleActiveIndex = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div id={link} className="lg:block bg-dop-bg pb-6">
            <div className="bg-main-bg faq_wrapper">
                <div className="container py-16 grid grid-cols-1 lg:grid-cols-4 max-lg:flex max-lg:flex-col gap-6">
                    <div className="flex flex-col gap-6 col-span-1">
                        <div className="flex items-center justify-center gap-4 pb-14">
                            <Image src={'/media/icons/arrow-left.svg'}
                                   width={isMobile ? 13.5 : 27}
                                   height={isMobile ? 24 : 48}
                                   alt="arrow"
                                   loading="lazy"
                                   decoding="async"/>
                            <h2 className="-mb-2 text-xl lg:text-h2 text-white-t font-over">FAQ</h2>
                            <Image src={'/media/icons/arrow-right.svg'}
                                   width={isMobile ? 13.5 : 27}
                                   height={isMobile ? 24 : 48}
                                   alt="arrow"
                                   loading="lazy"
                                   decoding="async"/>
                        </div>
                        <ul className="flex flex-col gap-3 text-white-t text-t1">
                            {Object.keys(faqData).map((category) => (
                                <li
                                    key={category}
                                    className={`hover:text-purple-b cursor-pointer transition relative max-lg:text-h3 ${
                                        selectedCategory === category ? "text-purple-b font-bold" : ""
                                    }`}
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    <span className="faq-item-prefix">-</span> {category}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="col-span-3">
                        <ul className="flex flex-col gap-5">
                            {selectedCategory && faqData[selectedCategory] ? (
                                faqData[selectedCategory].map((item, index) => (
                                    <FaqItem
                                        key={index}
                                        index={index}
                                        isActive={activeIndex === index}
                                        toggle={() => toggleActiveIndex(index)}
                                        question={item.question}
                                        answer={item.answer}
                                    />
                                ))
                            ) : (
                                <p className="text-white">Загрузка...</p>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Faq;
