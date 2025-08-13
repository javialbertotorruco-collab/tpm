import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const indicadores = [
  { titulo: "Disponibilidad", valor: "92%", color: "bg-green-500" },
  { titulo: "Eficiencia Operativa", valor: "88%", color: "bg-blue-500" },
  { titulo: "Tiempo Promedio Operación", valor: "6.2 h", color: "bg-yellow-500" },
  { titulo: "Tiempo Mantenimiento", valor: "1.1 h", color: "bg-red-500" }
];

const dataBarras = [
  { mes: "Ene", fracTanks: 85, cajas: 78 },
  { mes: "Feb", fracTanks: 90, cajas: 80 },
  { mes: "Mar", fracTanks: 92, cajas: 85 },
  { mes: "Abr", fracTanks: 88, cajas: 82 },
  { mes: "May", fracTanks: 94, cajas: 87 },
];

const dataLinea = [
  { mes: "Ene", tiempo: 6.5 },
  { mes: "Feb", tiempo: 6.3 },
  { mes: "Mar", tiempo: 6.0 },
  { mes: "Abr", tiempo: 6.4 },
  { mes: "May", tiempo: 6.2 },
];

const equipos = [
  { id: "FT-001", tipo: "Frac Tank", estado: "Operativo", ultimaRev: "2025-08-10" },
  { id: "FT-002", tipo: "Frac Tank", estado: "En Mantenimiento", ultimaRev: "2025-08-08" },
  { id: "CJ-010", tipo: "Caja", estado: "Operativo", ultimaRev: "2025-08-12" },
  { id: "CJ-011", tipo: "Caja", estado: "Pendiente", ultimaRev: "2025-08-05" }
];

export default function App() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Tablero Operativo - AKAAL-J
      </h1>

      {/* Indicadores */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {indicadores.map((item, index) => (
          <Card key={index} className="shadow-md">
            <CardContent className="flex flex-col items-center p-4">
              <div className={`w-16 h-16 rounded-full ${item.color} flex items-center justify-center text-white font-bold text-lg`}>
                {item.valor}
              </div>
              <p className="mt-2 text-gray-700 font-semibold">{item.titulo}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Gráficas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="shadow-md">
          <CardContent>
            <h2 className="text-xl font-semibold mb-4">Disponibilidad Mensual</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={dataBarras}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="fracTanks" fill="#10b981" name="Frac Tanks" />
                <Bar dataKey="cajas" fill="#3b82f6" name="Cajas" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardContent>
            <h2 className="text-xl font-semibold mb-4">Tiempo Promedio de Operación</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={dataLinea}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="tiempo" stroke="#f59e0b" name="Horas" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabla */}
      <Card className="shadow-md">
        <CardContent>
          <h2 className="text-xl font-semibold mb-4">Estado de Equipos</h2>
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr>
                <th className="border px-4 py-2">ID</th>
                <th className="border px-4 py-2">Tipo</th>
                <th className="border px-4 py-2">Estado</th>
                <th className="border px-4 py-2">Última Revisión</th>
              </tr>
            </thead>
            <tbody>
              {equipos.map((eq, idx) => (
                <tr key={idx}>
                  <td className="border px-4 py-2">{eq.id}</td>
                  <td className="border px-4 py-2">{eq.tipo}</td>
                  <td className={`border px-4 py-2 ${eq.estado === "Operativo" ? "text-green-600" : eq.estado === "En Mantenimiento" ? "text-yellow-600" : "text-red-600"}`}>
                    {eq.estado}
                  </td>
                  <td className="border px-4 py-2">{eq.ultimaRev}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
npm install recharts lucide-react