"use client"
import {Button2} from "@/app/components/button2";
import React from "react";

export default function NotFound(){
    return (
    <div className="bg-white-t">
        <div className="bg-main-bg flex flex-col justify-center items-center min-h-[650px] lg:min-h-[900px] px-4 lg:px-0 bg_notfound w-full">
            <div className="flex justify-center items-center relative w-1/2 mb-6">
                <img src="/media/img/404.png" alt="img"/>
                <img className="fixed w-[8%]" src="/media/img/gameover.png" alt="img"/>
            </div>
            <div className="text-white-t text-base lg:text-h3 text-center font-over uppercase">
                Увы, но эта страница где-то затерялась в галактике Интернета
            </div>
            <Button2 onClick={() => window.location.href = "/"}
                     txt={"Вернуться на главную"}
                     className="w-full lg:w-auto justify-center anim-btn"/>
        </div>
    </div>
    )
}