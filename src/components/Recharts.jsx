"use client"

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export function Recharts({ data = [] }) {
  return (
    <section className="w-full min-w-0 relative">
        <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis tick={{fontSize : "12px"}} dataKey="name" />
            <YAxis tick={{fontSize : "12px"}} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: '11px', justifyContent: 'center'}} />
            <Bar dataKey="Beneficios" fill="#22c55e" />
            <Bar dataKey="Ingresos" fill="#3b82f6" />
            <Bar dataKey="Prestamos" fill="#F99910" />
            <Bar dataKey="Retiros" fill="#ef4444" />
        </BarChart>
        </ResponsiveContainer>
    </section>
  )
}
