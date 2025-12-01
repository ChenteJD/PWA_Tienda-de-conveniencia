import React from 'react';

function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-primary">
        <thead>
          <tr>
            <th>Código de barras</th>
            <th>Descripción</th>
            <th>Marca</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Caducidad</th>
            <th colSpan="2">Opciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id || p.barcode}>
              <td>{p.barcode}</td>
              <td>{p.description}</td>
              <td>{p.brand}</td>
              <td>${p.price}</td>
              <td>{p.stock}</td>
              <td>{p.expiredDay ? new Date(p.expiredDay).toLocaleDateString() : 'N/A'}</td>
              <td><button className="btn btn-warning btn-sm" onClick={() => onEdit(p)}>Editar</button></td>
              <td><button className="btn btn-danger btn-sm" onClick={() => onDelete(p.barcode)}>Eliminar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;