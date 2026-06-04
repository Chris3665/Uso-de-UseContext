import { useEffect, useState } from 'react';
import Product from './Product';

const Products = () => {
    // Estado local solo para guardar los productos de la API
    const [products, setProducts] = useState([]);

    // Hacemos el fetch a la FakeStore API al montar el componente
    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error("Error al obtener productos:", err));
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h2>Productos disponibles:</h2>
            {/* Cuadrícula de 3 columnas requerida  */}
            <div className='container' style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                {products ? (
                    products.map(p => (
                        // AQUÍ se cumple la única excepción de la tarea: usar props solo para pasar el producto
                        <Product key={p.id} {...p} />
                    ))
                ) : (
                    <p>No se han encontrado productos</p>
                )}
            </div>
        </div>
    );
};

export default Products;