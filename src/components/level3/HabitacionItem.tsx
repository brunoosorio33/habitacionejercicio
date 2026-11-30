import type { Habitacion } from "../../types/Habitacion.types";

interface HabitacionItemProps {
    habitacion: Habitacion;
    modoAccesible: boolean;
    onToggle: (id: number) => void;
}

export function HabitacionItem({
    habitacion,
    modoAccesible,
    onToggle
}: HabitacionItemProps) {
    return (
        <button
            onClick={() => onToggle(habitacion.id)}
            className={`p-5 rounded-lg border transition-all duration-300 hover:scale-105 ${
                habitacion.encendida
                    ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                    : "bg-slate-100 border-slate-300 text-slate-600"
            } ${
                modoAccesible ? "text-xl" : "text-base"
        }`}
        >
            <span className="font-semibold">
                {habitacion.nombre}
            </span>

            <span className="block mt-2">
                {habitacion.encendida
                    ? "Luz Encendida"
                    : "Luz Apagada"}
            </span>
        </button>
    );
}
