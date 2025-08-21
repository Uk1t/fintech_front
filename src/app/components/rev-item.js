import React from 'react';
import Image from "next/image";
import {API_URL} from "@/constants";


export function RevItem({review}) {
    const photoUrl = review.photo
        ? `${API_URL}/uploads/${review.photo}`
        : '/media/img/photo.jpeg';

    return (
        <div className={'bg-white-t rounded-[40px] max-w-[755px] h-[310px] p-6 relative'}
             style={{
                 backgroundImage: `url('/media/icons/Rectangle 4.png')`,
                 backgroundSize: '134px',
                 backgroundRepeat:'no-repeat',
                 backgroundPosition: '0px -1px',

                 width: '100%',
             }}>
             <div className="rounded-full overflow-hidden h-20 w-20 mr-4 absolute -top-2 -left-0">
                 <Image className="object-cover !h-20" height={100} width={80} src={`${photoUrl}`} alt="" quality={75}/>
             </div>
            <div className="flex flex-col justify-between h-full">
                <div className=" mb-16 pl-24 pt-3">
                    <div className="name text-h3">{review.name}</div>
                    <div className="text-t3">{review.position}</div>
                </div>
                <div className="text-t2 mb-4">
                    {review.description}
                </div>
                <div className="mt-auto">
                    {new Date(review.createdAt).toLocaleString("ru-RU", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                    })}
                </div>
            </div>
        </div>
    );
}

export default RevItem;