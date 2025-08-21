import React from 'react';
import Link from "next/link";

export const TeamItem = ({name, photo, description, link, linkName}) => {
    return (
        <div className={"overflow-x-hidden"}>
            <div className={'team_item flex flex-col gap-3 border-12 items-start max-lg:items-center'}>
                <div className="overflow-y-hidden">
                    <div className={'text-white-t team_name text-h3 font-bold'}>{name}</div>
                </div>
                {photo && <img src={photo} alt={name} loading="lazy" className="team_photo"/>}
                <div className={'text-white-t flex gap-3'}>
                    <span>{description}</span>
                    {link && <Link className={'text-purple-b'} href={link}>[{linkName}]</Link>}
                </div>
            </div>
        </div>
    );
};

export default TeamItem;