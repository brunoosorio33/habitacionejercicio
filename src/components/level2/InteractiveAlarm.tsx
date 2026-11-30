import { useState } from "react";

export function InteractiveAlarm() {

    const [alarmaActiva, setAlarmaActiva] = useState(false);

    return (
        <section className="bg-white p-6 rounded-xl shadow-lg">
            
            <h2 className="text-xl font-bold text-emerald-800 mb-4">
                Alarma inteligente
            </h2>

            <button
                onClick={() => setAlarmaActiva(!alarmaActiva)}
                className={`w-32 h-32 rounded-lg border-4 transition-all duration-300 hover:bg-yellow-300 ${
                    alarmaActiva
                        ? "border-red-500 bg-red-100"
                        : "border-gray-300 bg-gray-200"
                }`}
            >
                {alarmaActiva ? "Alarma activa" : "Alarma apagada"}
            </button>

        </section>
    );
}
