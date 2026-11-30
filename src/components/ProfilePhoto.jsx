import usePhotoSrc from "../hook/usePhotoSrc.jsx";

export default function ProfilePhoto({ src, alt, className = "" }) {
    const photo = usePhotoSrc(src);

    if (!photo) {
        return <span className={`inline-block rounded-full bg-gray-200 ${className}`} />;
    }

    return <img src={photo} alt={alt} className={className} />;
}
