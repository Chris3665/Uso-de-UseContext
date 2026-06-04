import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

const ModalProduct = () => {
    // Consumimos todo del contexto, nada de props
    const { isModalOpen, setIsModalOpen, selectedProduct, multiplier } = useContext(DataContext);

    // Si el modal está cerrado o no hay producto seleccionado, no renderiza nada
    if (!isModalOpen || !selectedProduct) return null;

    return (
        // Fondo oscuro semitransparente
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex',
            justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
            {/* Cuadro blanco del modal */}
            <div style={{
                background: 'white', padding: '30px', borderRadius: '8px',
                maxWidth: '500px', textAlign: 'center'
            }}>
                <img src={selectedProduct.image} alt={selectedProduct.title} style={{ width: '200px', height: '200px', objectFit: 'contain' }} />
                <p style={{ fontWeight: 'bold', marginTop: '15px' }}>{selectedProduct.title}</p>
                <p style={{ fontSize: '0.85rem', color: '#555' }}>{selectedProduct.description}</p>
                {/* Precio con factor multiplicador aplicado */}
                <h3>Q{(selectedProduct.price * multiplier).toFixed(2)}</h3>
                
                <button 
                    onClick={() => setIsModalOpen(false)} 
                    style={{ marginTop: '15px', padding: '10px 20px', cursor: 'pointer' }}
                >
                    Cerrar
                </button>
            </div>
        </div>
    );
};

export default ModalProduct;