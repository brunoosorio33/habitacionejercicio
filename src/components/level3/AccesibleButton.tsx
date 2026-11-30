interface AccessibleButtonProps {
    modoAccesible: boolean;
    onToggle: () => void;
}

export function AccessibleButton({
    modoAccesible,
    onToggle
}: AccessibleButtonProps) {
    return (
        <button
            onClick={onToggle}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
            {modoAccesible
                ? "Desactivar accesibilidad"
                : "Modo Accesible"}
        </button>
    );
}
