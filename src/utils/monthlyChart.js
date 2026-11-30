const MONTH_NAMES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

// Movimientos nuevos llevan `timestamp`; los antiguos solo tienen `date` como texto dd/mm/yyyy
export function getMovementDate(movement) {
    if (movement?.timestamp) {
        const date = new Date(movement.timestamp);
        if (!Number.isNaN(date.getTime())) return date;
    }
    const parts = String(movement?.date ?? "").split(/[/\-.]/);
    if (parts.length !== 3 || parts.some((part) => !/^\d+$/.test(part))) return new Date(NaN);
    const [day, month, year] = parts.map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
        ? date
        : new Date(NaN);
}

function monthKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function getRecentMonths(now = new Date()) {
    const months = [];
    for (let i = 5; i >= 0; i--) {
        months.push(monthKey(new Date(now.getFullYear(), now.getMonth() - i, 1)));
    }
    return months;
}

export function getMonthOptions(movements = [], now = new Date(), selectedMonths = []) {
    const months = new Set([...getRecentMonths(now), ...selectedMonths]);
    movements.forEach((movement) => {
        const date = getMovementDate(movement);
        if (!Number.isNaN(date.getTime())) months.add(monthKey(date));
    });
    return [...months].sort().map((value) => ({
        value,
        label: `${MONTH_NAMES[Number(value.slice(5, 7)) - 1]} ${value.slice(0, 4)}`,
    }));
}

export function getMonthlyData(movements = [], selectedMonths = []) {
    const buckets = new Map([...new Set(selectedMonths)].sort().map((key) => {
        const [year, month] = key.split("-").map(Number);
        return [key, {
            name: `${MONTH_NAMES[month - 1]} ${year}`,
            Ingresos: 0,
            Retiros: 0,
            Prestamos: 0,
            Beneficios: 0,
        }];
    }));

    movements.forEach((movement) => {
        const date = getMovementDate(movement);
        if (Number.isNaN(date.getTime())) return;

        const bucket = buckets.get(monthKey(date));
        if (!bucket) return;

        const parsedAmount = parseFloat(movement.amount);
        if (!Number.isFinite(parsedAmount)) return;
        const amount = Math.abs(parsedAmount);
        if (movement.description === "Ingresar") {
            bucket.Ingresos += parsedAmount;
        } else if (movement.description === "Retirar") {
            bucket.Beneficios += amount;
            bucket.Retiros += amount;
        } else if (movement.description === "Prestamo") {
            bucket.Prestamos += amount;
            bucket.Retiros += amount;
        }
    });

    return [...buckets.values()];
}

export function getLastSixMonthsData(movements = [], now = new Date()) {
    return getMonthlyData(movements, getRecentMonths(now));
}
