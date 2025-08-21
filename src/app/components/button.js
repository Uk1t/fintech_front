
export const Button=({ gradient = false })=>{
    return (
        <div className={`${gradient ? "gradient" : "bg-purple-b"} w-28 h-12 rounded-sm`}>
            <div className={`${gradient? "":"bg-purple"} px-6 py-3 !gray50-bg h-full rounded-sm `}>
                <span className="font-medium uppercase text-white">Button</span>
            </div>
        </div>
    )

}
export default Button