export const Tag=({txt}) => {
    return (
        <div className="flex items-center gap-1 text-xs lg:text-sm">
            <img src={'/media/icons/arrow-left.svg'} width={9} height={16} alt="alt" loading="lazy" decoding="async"/>
            <span className="ml-0.5 font-medium">{txt}</span>
            <img src={'/media/icons/arrow-right.svg'} width={9} height={16} alt="alt" loading="lazy" decoding="async"/>
        </div>
    )
}
export default Tag