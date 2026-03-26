import { useState } from "react";

export const ListaCompras = () => {
    const [productos, setProductos] = useState([]);
    const [nuevoProducto, setNuevoProducto] = useState("");

    const agregarProducto = () => {
    if (nuevoProducto.trim() !== "") {
        setProductos([...productos, nuevoProducto]);
        setNuevoProducto("");
    }
    };

    const eliminarProducto = (index) => {
    setProductos(productos.filter((_, i) => i !== index));
    };

    return (
    <>
        <h2>Lista de Compras</h2>
        <input
        type="text"
        value={nuevoProducto}
        onChange={(e) => setNuevoProducto(e.target.value)}
        />
        <button onClick={agregarProducto}>Agregar</button>
        <ul>
        {productos.map((producto, index) => (
            <li key={index}>
            {producto}
            <button onClick={() => eliminarProducto(index)}>
                Eliminar
            </button>
            </li>
        ))}
        </ul>
    </>
    );
};