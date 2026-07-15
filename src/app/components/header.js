'use client';

import Link from "next/link";
import Image from "next/image";
import {useEffect, useState} from "react";
import {useAnchorStore, usePopupCallback, useViewPortStore} from "@/app/store/store";
import {API_URL} from "@/constants";
import Button2 from "@/app/components/button2";
import Popup from '@/app/components/popup';


export const Header = ({ links = [], company = {} }) => {
    const {isMobile} = useViewPortStore();
    const activeAnchor = useAnchorStore((state) => state.activeAnchor)
    const { setIsMobile } = useViewPortStore();
    const { showPopupCallback,setShowPopupCallback } = usePopupCallback();

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    const [showMnu, setShowMnu] = useState(false);

    // Если данных нет, ничего не рендерим
    if (!company) return null;

    return (
        <>
            <header className={'sticky top-0 py-6 bg-main-bg z-30'}>
                {showPopupCallback && <Popup />}
                <div className={'container flex items-center'}>
                    <Link href={'/'}>
                        {isMobile ? (
                            <Image src={'/media/logo-header-m.svg'} width={112} height={48} alt="img" loading="lazy"
                                   decoding="async"/>
                        ) : (
                            <Image src={'/media/logo.svg'} width={207} height={64} alt="img" loading="lazy"
                                   decoding="async"/>
                        )}
                    </Link>
                    <nav className={'hidden lg:flex gap-2 ml-auto bg-dop-bg text-white-t uppercase rounded-full'}>
                        {links.map((item, index) => (
                            <Link href={`/#${item.link}`}
                                  className={`py-5 px-8 transition-colors duration-300 rounded-full select-none hover:bg-purple-b ${activeAnchor === item.link ? 'bg-purple-b' : ''}`}
                                  key={item.id}>{item.name}</Link>
                        ))}
                    </nav>
                    <button type="button"
                            onClick={() => setShowMnu(current => !current)}
                            className={`relative lg:hidden w-12 h-12 ml-auto bg-white rounded-full mnu-btn ${showMnu ? 'mnu-btn--show' : ''}`}></button>
                    {/*<button type="button"
                            className="hidden lg:block w-16 h-16 ml-8 bg-blue-b text-white-t uppercase rounded-full">
                        en
                    </button>*/}
                </div>
            </header>
            {showMnu && (
                <div
                    className="fixed rigth-0 top-0 w-full h-screen bg-white-t rounded-tl-[48px] rounded-bl-[48px] z-40">
                    <div className="flex justify-between px-4 pt-6">
                        <Link href={'/'}>
                            <img src={'/media/logo-m.svg'} alt="logo" loading="lazy" decoding="async"/>
                        </Link>
                        <button type="button"
                                onClick={() => setShowMnu(current => !current)}
                                className={`relative lg:hidden w-12 h-12 ml-auto bg-white-t rounded-full mnu-btn z-50 
                                    ${showMnu ? 'mnu-btn--show' : ''}`}></button>
                    </div>
                    <nav className="flex flex-col h-[345px] overflow-y-scroll">
                    {links.map((item, index) => (
                            <Link href={`#${item.link}`}
                                  className={`px-4 pt-6 pb-1 text-t1 font-over font-medium border-b border-b-gray50 uppercase 
                                    ${activeAnchor === item.link ? 'text-white-t bg-purple-b' : ''}`}
                                  onClick={() => setShowMnu(current => !current)}
                                  key={item.id}>{item.name}</Link>
                        ))}
                        {/*<div
                            className="flex items-center justify-between px-4 pt-6 pb-1 text-t1 font-over font-medium border-b border-b-gray50 uppercase">
                            Язык сайта
                            <button type="button"
                                    className="lg:hidden w-12 h-12 ml-8 bg-blue-b text-base text-white-t font-ibm uppercase rounded-full">ru</button>
                        </div>*/}
                    </nav>
                    <div className="flex flex-col px-4">
                        <Button2 txt="Оставить заявку"
                                 className="justify-center my-6 anim-btn"
                                 onClick={() => {setShowPopupCallback(true);setShowMnu(false);} }/>
                        <div className="w-full mb-4">Следите за нашими обновлениями в социальных сетях:</div>
                        <div className="flex gap-2">
                            {company.facebook && (
                                <Link href={company.facebook} className="w-12 h-12 rounded-full overflow-hidden">
                                    <div
                                        className="flex justify-center items-center w-full h-full bg-purple-b text-white-t uppercase rounded-full">
                                        FB
                                    </div>
                                </Link>
                            )}
                            {company.telegram && (
                                <Link href={company.telegram} className="w-12 h-12 rounded-full overflow-hidden">
                                    <div
                                        className="flex justify-center items-center w-full h-full bg-purple-b text-white-t uppercase rounded-full">
                                        TG
                                    </div>
                                </Link>
                            )}
                            {company.twitter && (
                                <Link href={company.twitter} className="w-12 h-12 rounded-full overflow-hidden">
                                    <div
                                        className="flex justify-center items-center w-full h-full bg-purple-b text-white-t uppercase rounded-full">
                                        TW
                                    </div>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Header
