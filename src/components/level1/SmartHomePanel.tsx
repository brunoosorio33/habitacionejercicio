import { useEffect } from "react";

interface SmartHomePanelProps {
    encendidas: number;
}

export function SmartHomePanel({ encendidas }: SmartHomePanelProps) {

    useEffect(() => {
        document.title = `SmartHome (${encendidas} encendidas)`;
    }, [encendidas]);

    return (
        <section className="bg-white p-6 rounded-xl shadow-lg border border-emerald-100">

            <h2 className="text-xl font-bold mb-4 text-emerald-800">
                Panel de habitaciones
            </h2>

            <p className="text-gray-600">
                Luces encendidas:
                <span className="ml-2 text-2xl font-bold text-emerald-600">
                    {encendidas}
                </span>
            </p>

            <p className="mt-3 text-sm text-gray-400">
                Sistema de iluminación inteligente
            </p>

        </section>
    );
}
