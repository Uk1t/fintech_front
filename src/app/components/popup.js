"use client";

import React, { useState } from "react";
import { API_URL } from "@/constants";
import {ReactSVG} from "react-svg";
import {Button2} from "@/app/components";
import {usePopupCallback, useViewPortStore} from "@/app/store/store";
import Image from "next/image";


export default function Popup () {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [company, setCompany] = useState("");
    const [isChecked, setIsChecked] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    // const [showPopup, setShowPopup] = useState(false)
    const { showPopupCallback , setShowPopupCallback} = usePopupCallback();

    const handleChange = () => {
        setIsChecked(!isChecked)
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const data = { name, phone, email, company, message: "Заявка с формы" };

        try {
            // console.log("Отправка данных:", data); // Логируем отправляемые данные
            // console.log("API URL:", API_URL);

            const response = await fetch(`${API_URL}/send-email`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();
            // console.log("Ответ сервера:", result);

            if (response.ok) {
                alert("Заявка успешно отправлена!");
                setShowPopupCallback(false); // Закрываем попап после успешной отправки
            } else {
                setError("Ошибка при отправке: " + result.message);
            }
        } catch (error) {
            console.error("Ошибка при отправке заявки:", error);
            setError("Не удалось отправить заявку. Проверьте соединение.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div id="popup"
             className="fixed top-0 left-0 w-screen h-screen z-50">
            <div className="w-full h-full bg-main-bg opacity-65"
                 onClick={() => setShowPopupCallback(false)}></div>
            <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11/12 lg:w-3/4 py-8 lg:py-12 2xl:py-16 bg-dop-bg rounded-[48px] z-10"
                onClick={e => e.stopPropagation()}>
                <h2 className="mb-8 lg:mb-12 px-6 text-xl lg:text-h2 text-white-t text-center font-over uppercase">
                    Оставьте заявку и мы вам перезвоним
                </h2>
                <div className="flex gap-6">
                    <div className="relative hidden lg:block w-1/2">
                        <Image
                            src="/media/img/popup-bg.png"
                            height={560}
                            width={640}
                            className="absolute left-0 -bottom-16 max-h-[560px] rounded-bl-[48px]"
                            alt="bg img"
                            loading="lazy"
                            decoding="async"
                            quality={90}
                        />
                    </div>
                    <form className="flex flex-col gap-6 w-full lg:w-1/2 px-2 lg:px-0 lg:pr-6" onSubmit={handleSubmit}>
                        <label className="relative block lg:mb-2 text-white">
                            <span className="absolute -top-[7px] left-[30px] bg-dop-bg px-[5px] text-xs lg:text-sm">ФИО</span>
                            <input
                                type="text"
                                name="name"
                                className="w-full py-3 lg:py-4 px-6 bg-transparent border border-white rounded-full"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </label>
                        <label className="relative block lg:mb-2 text-white">
                            <span className="absolute -top-[7px] left-[30px] bg-dop-bg px-[5px] text-xs lg:text-sm">Телефон</span>
                            <input
                                type="text"
                                name="phone"
                                className="w-full py-3 lg:py-4 px-6 bg-transparent border border-white rounded-full"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                        </label>
                        <label className="relative block lg:mb-2 text-white">
                            <span className="absolute -top-[7px] left-[30px] bg-dop-bg px-[5px] text-xs lg:text-sm">E-mail</span>
                            <input
                                type="email"
                                name="email"
                                className="w-full py-3 lg:py-4 px-6 bg-transparent border border-white rounded-full"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </label>
                        <label className="relative block lg:mb-2 text-white">
                            <span className="absolute -top-[7px] left-[30px] bg-dop-bg px-[5px] text-xs lg:text-sm">Компания</span>
                            <input
                                type="text"
                                name="company"
                                className="w-full py-3 lg:py-4 px-6 bg-transparent border border-white rounded-full"
                                value={company}
                                onChange={(e) => setCompany(e.target.value)}
                            />
                        </label>

                        <label className="flex items-center gap-2 py-2 text-sm lg:text-base text-white-t cursor-pointer select-none">
                            <input type="checkbox" className="hidden" checked={isChecked} onChange={handleChange}
                                   required/>
                            <ReactSVG className={`privacy-svg ${isChecked ? "show" : ""}`}
                                      src="/media/icons/checkbox_v2.svg"/>
                            <span>Я согласен с политикой обработки данных</span>
                        </label>

                        {error && <div className="text-red-500">{error}</div>}

                        <Button2 type="submit"
                                 className="justify-between !mt-0 anim-btn"
                                 txt={loading ? "Отправка..." : "Отправить заявку"}
                                 onClick={handleSubmit}/>
                    </form>
                </div>
                <button type="button"
                        className="close-btn"
                        onClick={() => setShowPopupCallback(false)}>
                </button>
            </div>
        </div>
    );
};
