import { useEffect, useState } from "react";

// setTimeout no admite retrasos mayores de ~24.8 días, así que se limita y se reprograma al disparar
const MAX_TIMEOUT = 2147483647;

export default function useCurrentDate() {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        const id = setTimeout(() => setNow(new Date()), Math.min(nextMonth - now, MAX_TIMEOUT));
        return () => clearTimeout(id);
    }, [now]);

    return now;
}
