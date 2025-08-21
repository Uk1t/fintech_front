"use client";

import Image from "next/image";


export const Button2 = ({ txt, onClick, arrow, className }) => {
    return (
        <button
            onClick={onClick}
            type="button"
            className={"flex items-center gap-4 mt-12 !py-4 !px-8 bg-purple-b text-a1 text-white-t font-medium uppercase rounded-full select-none " + className}
        >
            <span>{txt}</span>
            <Image
                className={arrow ? "arrow_down" : ""}
                src="/media/icons/arrow-btn.svg"
                width={10}
                height={10}
                alt="btn"
                loading="lazy"
                decoding="async"
            />
        </button>
    );
};

export default Button2;
