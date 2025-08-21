"use client"
import React from 'react';
import Button2 from "@/app/components/button2";

function Thx(props) {
    return <div className={"bg-white-t "}>
        <div className="flex flex-col justify-center items-center min-h-[650px] lg:min-h-[900px] px-4 lg:px-0 bg-main-bg bg_notfound w-full">
            <div className={"text-white-t text-2xl lg:text-h1 text-center font-over uppercase"}>Спасибо за заявку</div>
            <div className={"text-white-t text-base lg:text-h3 text-center font-over uppercase"}>вскоре наш специалист свяжется с вами</div>
            <Button2 onClick={() => window.location.href = "/"}
                     txt={"Вернуться на главную"}
                     className="w-full lg:w-auto justify-center anim-btn"/>
        </div>
    </div>
}

export default Thx;