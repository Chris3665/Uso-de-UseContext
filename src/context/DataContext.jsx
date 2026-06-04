import { createContext, useState } from 'react';

// 1. Creamos el contexto que importaremos en los demás componentes
export const DataContext = createContext();

export const DataProvider = ({ children }) => {
    // Estado para el factor multiplicador
    const [multiplier, setMultiplier] = useState(20);
    // Estado para saber qué producto se le dio click
    const [selectedProduct, setSelectedProduct] = useState(null);
    // Estado para controlar si el modal está visible o no
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Proveemos estos estados y sus funciones actualizadoras a toda la app
    return (
        <DataContext.Provider value={{
            multiplier, setMultiplier,
            selectedProduct, setSelectedProduct,
            isModalOpen, setIsModalOpen
        }}>
            {children}
        </DataContext.Provider>
    );
};