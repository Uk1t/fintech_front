'use client';

import React, { useLayoutEffect, useState, useRef, useEffect } from "react";
import { Button2 } from "@/app/components";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAnchorStore } from "@/app/store/store";
import { useIntersection } from "react-use";
import { ReactSVG } from "react-svg";
import { API_URL } from "@/constants";

gsap.registerPlugin(ScrollTrigger);

export const Contact = ({ activeAnchor, link, content }) => {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [company, setCompany] = useState("");
    const [isChecked, setIsChecked] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Валидация email
    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        // Проверка на заполненность обязательных полей
        if (!name.trim() || !email.trim() || !phone.trim()) {
            setError("Пожалуйста, заполните все обязательные поля.");
            setLoading(false);
            return;
        }

        // Проверка формата email
        if (!isValidEmail(email)) {
            setError("Пожалуйста, введите корректный email.");
            setLoading(false);
            return;
        }

        const data = { name, phone, email, company, message: "Заявка с формы" };

        try {
            const response = await fetch(`${API_URL}/send-email`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await response.json();
            if (response.ok) {
                alert("Заявка успешно отправлена!");
                // Очистка полей после успешной отправки
                setName("");
                setEmail("");
                setPhone("");
                setCompany("");
                setIsChecked(true);
            } else {
                setError("Ошибка при отправке: " + result.message);
            }
        } catch (error) {
            setError("Не удалось отправить заявку. Проверьте соединение.");
        } finally {
            setLoading(false);
        }
    };

    useLayoutEffect(() => {
        if (typeof window !== "undefined") {
            const timeout = setTimeout(() => {
                gsap.from(".contact_text", {
                    y: 400,
                    opacity: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: ".contact_wrapper",
                        scrub: true,
                        start: "top 70%",
                        end: "top 30%"
                    }
                });
            }, 100);
            return () => clearTimeout(timeout);
        }
    }, []);

    const setActiveAnchor = useAnchorStore((state) => state.setActiveAnchor);
    const intersectionRef = useRef(null);
    const intersection = typeof window !== "undefined" ? useIntersection(intersectionRef, { threshold: 0.4 }) : null;

    useEffect(() => {
        if (typeof window !== "undefined" && intersection?.isIntersecting) {
            setActiveAnchor(activeAnchor);
        }
    }, [activeAnchor, intersection?.isIntersecting]);

    return (
        <div id={link} className="lg:block bg-white-t pb-2" ref={intersectionRef}>
            <div className="bg-dop-bg text-white-t py-16 contact_wrapper">
                <div className="container flex flex-col gap-3 items-center">
                    <h2 className="text-9xl font-over font-bold max-lg:text-h2">
                        {content.title}
                    </h2>
                    <div className="overflow-y-hidden flex justify-center">
                        <div className="text-h2 contact_text font-over bold w-3/6 text-center max-lg:text-t3 max-lg:w-full">
                            {content.main_text}
                        </div>
                    </div>
                    <div className="form w-full">
                        <form className="contact_form max-lg:grid-cols-1" onSubmit={handleSubmit}>
                            <label className="text-t3 relative">
                                <span>ФИО</span>
                                <input
                                    name="name"
                                    className="text-t1"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </label>
                            <label className="text-t3 relative">
                                <span>E-mail</span>
                                <input
                                    name="email"
                                    className="text-t1"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </label>
                            <label className="text-t3 relative">
                                <span>Телефон</span>
                                <input
                                    name="phone"
                                    className="text-t1"
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />
                            </label>
                            <label className="text-t3 relative">
                                <span>Компания</span>
                                <input
                                    name="company"
                                    className="text-t1 focus:bg-main-bg"
                                    type="text"
                                    value={company}
                                    onChange={(e) => setCompany(e.target.value)}
                                />
                            </label>
                            <label className="flex items-center gap-3 text-white-t cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    className="hidden"
                                    checked={isChecked}
                                    onChange={() => setIsChecked(!isChecked)}
                                    required
                                />
                                <ReactSVG
                                    className={`privacy-svg ${isChecked ? 'show' : ''}`}
                                    src="/media/icons/checkbox_v2.svg"
                                />
                                <span>Я согласен с политикой обработки данных</span>
                            </label>
                            {error && <p className="text-red-500">{error}</p>}
                            <Button2
                                type="submit"
                                className="anim-btn"
                                txt={loading ? "Отправка..." : "Оставить заявку"}
                                onClick={(e) => handleSubmit(e)}
                            />
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;