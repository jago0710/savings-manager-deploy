import { useEffect, useState } from "react";
import { getCachedProfilePhoto, getProfilePhoto, subscribeProfilePhoto } from "../utils/profilePhoto.js";

const usePhotoSrc = (url) => {
    const [src, setSrc] = useState(() => getCachedProfilePhoto(url));

    useEffect(() => {
        let active = true;
        setSrc(getCachedProfilePhoto(url));

        getProfilePhoto(url).then((result) => {
            if (active) setSrc(result);
        });

        const unsubscribe = subscribeProfilePhoto((changedUrl) => {
            if (active && changedUrl === url) setSrc(getCachedProfilePhoto(url));
        });

        return () => {
            active = false;
            unsubscribe();
        };
    }, [url]);

    return src;
};

export default usePhotoSrc;
