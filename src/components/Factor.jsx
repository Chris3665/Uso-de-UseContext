import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

const Factor = () => {
    // Consumimos el estado del multiplicador directamente del contexto
    const { multiplier, setMultiplier } = useContext(DataContext);

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <label style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Multiplicador: </label>
            <br />
            {/* Actualizamos el contexto cada vez que el usuario escribe un número */}
            <input
                type="number"
                value={multiplier}
                onChange={(e) => setMultiplier(Number(e.target.value))}
                style={{ marginTop: '10px', padding: '5px' }}
            />
        </div>
    );
};

export default Factor;