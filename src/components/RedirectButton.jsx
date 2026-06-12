import { color } from "chart.js/helpers"

export default function RedirectButton({title, description, icon: Icon, BorderColor, backgroundColor, href, iconColor, src}) {
    const colors = `border: 1px solid ${BorderColor}; background: ${backgroundColor};`

    return(
        <a href={href} className="border py-4 pr-2 pl-4 w-full rounded-md justify-between bg-gray-50 border-gray-400 hover:border-gray-500 hover:shadow-gray-300 hover:shadow flex flex-row gap-3 hover:cursor-crosshair" style={{borderColor: BorderColor, background: backgroundColor}}>
            <div className="flex flex-col justify-center gap-4 basis-4/5">
                <p className="text-2xl font-normal">{title}</p>
                <p>{description}</p>
            </div>
            <div className="w-64 flex justify-end items-center rounded-md basis-3xs">
                <Icon className="w-6 h-6 hidden" style={{color: iconColor}} />
                <img className="h-[130px] w-[180px] object-cover" src={src} alt="img" />
            </div>
        </a>
    )
}