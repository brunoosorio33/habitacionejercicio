import { useState } from "react";
import { habitaciones } from "./data/MockListsHabitacion";
import { SmartHomePanel } from "./components/level1/SmartHomePanel";
import { MasterLightButton } from "./components/level2/MasterLightButton";
import { InteractiveAlarm } from "./components/level2/InteractiveAlarm";
import { HabitacionList } from "./components/level3/HabitacionList";

export function App() {
    const [listaHabitaciones, setListaHabitaciones] = useState(habitaciones);

    const encendidas = listaHabitaciones.filter(
        (habitacion) => habitacion.encendida
    ).length;

    const todasEncendidas = encendidas === listaHabitaciones.length;

    const cambiarLuces = () => {
        setListaHabitaciones(
            listaHabitaciones.map((habitacion) => ({...habitacion, encendida: !todasEncendidas
            }))
        );
    };

const cambiarHabitacion = (id: number) => {
        setListaHabitaciones(
            listaHabitaciones.map((habitacion) =>
                habitacion.id === id
                    ? { ...habitacion, encendida: !habitacion.encendida }
                    : habitacion
            )
        );
    };

    return (
        <main className="min-h-screen bg-slate-950 px-6 py-10">
            <div className="mx-auto max-w-5xl space-y-8">

                <header>
                    <h1 className="text-3xl font-extrabold text-white">SmartHome Mini</h1>
                    <p className="mt-2 text-slate-400">Panel de control inteligente para tu vivienda</p>
                </header>
                <SmartHomePanel encendidas={encendidas} />
                <section className="grid gap-6 md:grid-cols-2">
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <h2 className="text-xl font-bold text-emerald-800 mb-4">Control de iluminación</h2>

                        <MasterLightButton
                            todasEncendidas={todasEncendidas}
                            onToggle={cambiarLuces} />
                    </div>

                    <InteractiveAlarm />
                </section>

                <HabitacionList
                    habitaciones={listaHabitaciones}
                    onToggle={cambiarHabitacion} />

            </div>
        </main>
    );
}

export default App;
