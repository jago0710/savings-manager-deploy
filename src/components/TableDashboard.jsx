import { Knob } from "primereact/knob";
import { MultiSelect } from "primereact/multiselect";
import { useState } from "react";
import { Recharts } from "./Recharts";
import { formatCurrency } from "../utils/currency";
import { getMonthOptions, getMonthlyData, getRecentMonths } from "../utils/monthlyChart";

const movementTypeFilters = {
    ingresos: (movement) => movement.description === "Ingresar",
    retiros: (movement) => movement.description === "Retirar" || movement.description === "Prestamo",
    prestamos: (movement) => movement.description === "Prestamo",
    beneficios: (movement) => movement.description === "Retirar",
};

const movementTypeTitles = {
    ingresos: "Ingresos",
    retiros: "Retiros",
    prestamos: "Préstamos",
    beneficios: "Beneficios",
};

export default function TableDashboard({ hidden, totalCurrent, totalTarget, TotalIncome, totalRatreats, totalLoans, totalBenefits, currency = "EUR", movements = [], now }) {
    const [selectedMovementType, setSelectedMovementType] = useState(null);
    const [selectedMonths, setSelectedMonths] = useState(null);

        const ratio = (Number(totalCurrent) / Number(totalTarget)) * 100;
        const porcentaje = Number.isFinite(ratio) && Number(totalTarget) > 0 ? Number(ratio.toFixed(2)) : null;
        const months = selectedMonths ?? getRecentMonths(now);
        const monthOptions = getMonthOptions(movements, now, months);
        const chartData = getMonthlyData(movements, months);
        const filteredMovements = movements.filter(movementTypeFilters[selectedMovementType] || (() => false));
        const cardClass = (type) => `w-full h-35 md:h-40 rounded-md border flex justify-around items-center transition-all duration-300 focus-visible:outline-2 focus-visible:outline-blue-600 ${selectedMovementType === type ? "border-blue-600 bg-blue-50 ring-2 ring-blue-200" : "border-gray-200 bg-white hover:scale-102 hover:bg-blue-50 hover:border-gray-300"}`;
      
    
    return(
        <div className="md:mt-0  p-2 grid lg:grid-cols-4 grid-cols-2 gap-2" hidden={hidden}>
                <div className=" rounded-md border p-3 border-gray-200 flex flex-col justify-around items-center bg-white col-span-2 md:col-span-4">
                    <div className="w-full text-center flex flex-row gap-5 justify-center items-center">
                        <div>
                            <p className="text-xl sm:text-3xl">
                                {formatCurrency(totalCurrent, currency)}
                            </p> {/**Total actual */}
                            <p>Saldo</p>
                        </div>
                        {porcentaje === null ? <span className="text-center text-gray-500">Sin objetivo</span> : (
                            <Knob value={Math.max(0, Math.min(100, porcentaje))} readOnly valueTemplate={`${porcentaje}%`} />
                        )}
                        <div>
                            <p className="text-xl sm:text-3xl">
                            {formatCurrency(totalTarget, currency)}
                            </p> {/**Total objetivo */}
                            <p>Objetivo</p>
                        </div>
                    </div>
                    <p className="text-gray-400 text-center">Falta {formatCurrency(totalTarget - totalCurrent, currency)} para tu objetivo</p>

                </div>
                <div className="col-span-2 md:col-span-4 bg-white border border-gray-200 rounded-md p-2">
                        <p className="text-center py-2 text-gray-600">Registros mensuales</p>
                        <div className="flex justify-center pb-2">
                            <MultiSelect inputId="dashboard-months" aria-label="Seleccionar meses del gráfico" value={months}
                                options={monthOptions} onChange={(e) => setSelectedMonths(e.value)}
                                placeholder="Selecciona meses" selectedItemsLabel="{0} meses seleccionados" maxSelectedLabels={2}
                                pt={{ input: { value: monthOptions.filter((option) => months.includes(option.value)).map((option) => option.label).join(", ") } }}
                                className="w-full sm:w-80" />
                        </div>
                        {months.length > 0 ? <Recharts data={chartData} /> : (
                            <p className="py-8 text-center text-gray-500">Selecciona al menos un mes para ver el gráfico.</p>
                        )}
                    </div>

                <button type="button" onClick={() => setSelectedMovementType("ingresos")} aria-label="Ver movimientos de ingresos" aria-pressed={selectedMovementType === "ingresos"} className={`${cardClass("ingresos")} text-left flex-col-reverse md:flex-row`}>
                    <div className="w-full text-center flex flex-col gap-2 justify-center items-center">
                        <span className="pi pi-arrow-up-right" style={{ fontSize: '1.5rem', color : "#0374ff" }}></span>
                        <p className="text-2xl sm:text-3xl">
                        {formatCurrency(TotalIncome, currency)}
                        </p> {/**Total ingresos */}
                        <p className="text-xl">Ingresos</p>
                    </div>
                </button>

                <button type="button" onClick={() => setSelectedMovementType("retiros")} aria-label="Ver movimientos de retiros" aria-pressed={selectedMovementType === "retiros"} className={cardClass("retiros")}>
                    <div className="w-full text-center flex flex-col gap-2 justify-center items-center">
                        <span className="pi pi-arrow-down-right" style={{ fontSize: '1.5rem', color : "red"}}></span>
                        <p className="text-2xl sm:text-3xl">
                        {formatCurrency(totalRatreats - totalRatreats * 2, currency)}
                        </p> {/**Total retiros */}
                        <p className="text-xl">Retiros</p>
                    </div>
                </button>

                <button type="button" onClick={() => setSelectedMovementType("prestamos")} aria-label="Ver movimientos de préstamos" aria-pressed={selectedMovementType === "prestamos"} className={cardClass("prestamos")}>
                    <div className="w-full text-center flex flex-col gap-2 justify-center items-center">
                        <span className="pi pi-building-columns" style={{ fontSize: '1.5rem', color : "#F98510"}}></span>
                        <p className="text-2xl sm:text-3xl">
                        {formatCurrency(totalLoans - totalLoans * 2, currency)}
                        </p> {/**Total prestamos */}
                        <p className="text-xl">Prestamos</p>
                    </div>
                </button>

                <button type="button" onClick={() => setSelectedMovementType("beneficios")} aria-label="Ver movimientos de beneficios" aria-pressed={selectedMovementType === "beneficios"} className={cardClass("beneficios")}>
                    <div className="w-full text-center flex flex-col gap-2 justify-center items-center">
                        <span className="pi pi-chart-line" style={{ fontSize: '1.5rem', color : "#069c0b"}}></span>
                        <p className="text-2xl sm:text-3xl">
                            {formatCurrency(totalBenefits - totalBenefits * 2, currency)}
                        </p> {/**Total beneficios */}
                        <p className="text-xl">Beneficios</p>
                    </div>
                </button>

                {selectedMovementType && <section aria-live="polite" className="col-span-2 lg:col-span-4 rounded-md border border-gray-200 bg-white p-4">
                    <h2 className="mb-3 text-lg font-semibold text-gray-800">Movimientos de {movementTypeTitles[selectedMovementType]}</h2>
                    <div className="max-h-[60vh] overflow-y-auto">
                        {filteredMovements.length > 0 ? filteredMovements.map((movement, index) => (
                            <div key={movement.id || `${movement.date}-${index}`} className="flex items-center justify-between gap-4 border-b border-gray-200 py-3">
                                <div className="min-w-0">
                                    <p className="font-medium text-gray-800">{movement.description}</p>
                                    <p className="truncate text-sm text-gray-500">{movement.date}{movement.user ? ` · ${movement.user}` : ""}</p>
                                </div>
                                <p className="shrink-0 font-semibold text-gray-800">{formatCurrency(movement.amount, currency)}</p>
                            </div>
                        )) : <p className="py-4 text-gray-500">No hay movimientos de esta categoría.</p>}
                    </div>
                </section>}

            </div>
    )
}