interface MasterLightButtonProps {
    todasEncendidas: boolean;
    onToggle: () => void;
}

export function MasterLightButton({
    todasEncendidas,
    onToggle
}: MasterLightButtonProps) {

    return (
        <button
            onClick={onToggle}
            className={`px-5 py-3 rounded-lg font-semibold text-white transition-colors ${
                todasEncendidas
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-emerald-600 hover:bg-emerald-700"
            }`}
        >
            {todasEncendidas ? "Apagar todas" : "Encender todas"}
        </button>
    );
}
