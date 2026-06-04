import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

// Recibe el producto mediante props (...p)
const Product = (props) => {
    // Obtenemos el multiplicador para el precio y los setters para abrir el modal
    const { multiplier, setSelectedProduct, setIsModalOpen } = useContext(DataContext);

    const handleProductClick = () => {
        // Al dar click, guardamos este producto en el contexto global y abrimos el modal
        setSelectedProduct(props);
        setIsModalOpen(true);
    };

    return (
        <div onClick={handleProductClick} style={{ border: '1px solid #ccc', padding: '15px', cursor: 'pointer', textAlign: 'center', background: '#f9f9f9' }}>
            <img src={props.image} alt={props.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
            <p style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{props.title}</p>
            {/* Mostramos el precio original multiplicado por el factor del contexto */}
            <p>Q{(props.price * multiplier).toFixed(2)}</p>
        </div>
    );
};

export default Product;