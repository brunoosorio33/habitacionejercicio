import { useState } from "react";
import type { Habitacion } from "../../types/Habitacion.types";
import { HabitacionItem } from "./HabitacionItem";
import { AccessibleButton } from "./AccesibleButton";

interface HabitacionListProps {
    habitaciones: Habitacion[];
    onToggle: (id: number) => void;
}

export function HabitacionList({habitaciones, onToggle}: HabitacionListProps) {
    const [modoAccesible, setModoAccesible] = useState(false);

    return (
        <section className="bg-white p-6 rounded-xl shadow-lg">

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-emerald-800">
                    Habitaciones
                </h2>
                <AccessibleButton
                    modoAccesible={modoAccesible}
                    onToggle={() => setModoAccesible(!modoAccesible)}
                />
            </div>
            <div className={`grid grid-cols-1 ${
                modoAccesible ? "gap-6" : "gap-4"
            }`}>
                {habitaciones.map((habitacion) => (
                    <HabitacionItem key={habitacion.id} habitacion={habitacion} modoAccesible={modoAccesible} onToggle={onToggle} />
                ))}
            </div>

        </section>
    );
}
