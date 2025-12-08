import React, { useState, useEffect } from 'react';
import ProductServices from '../services/ProductServicesLocalStorage';

function ProductForm({ productToEdit, onSave, onCancel }) {
  const [form, setForm] = useState({
    barcode: '',
    description: '',
    brand: '',
    category: '',
    cost: '',
    price: '',
    stock: '',
    expiredDay: ''
  });

  useEffect(() => {
    if (productToEdit) {
      setForm(productToEdit);
    } else {
      setForm({
        barcode: '',
        description: '',
        brand: '',
        category: '',
        cost: '',
        price: '',
        stock: '',
        expiredDay: ''
      });
    }
  }, [productToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (productToEdit) {
      const barcode = productToEdit.barcode;
      if (barcode) {
        await ProductServices.update(barcode, form);
      } else {
        alert("Error: No se pudo identificar el producto (falta código de barras).");
        return;
      }
    } else {
      await ProductServices.create(form);
    }
    setForm({
      barcode: '',
      description: '',
      brand: '',
      category: '',
      cost: '',
      price: '',
      stock: '',
      expiredDay: ''
    });
    onSave();
  };

  return (
    <div className="card card-body">
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-lg-6">
            <label htmlFor="txtBarcode" className="form-label">Código de barras</label>
            <input type="text" className="form-control" id="txtBarcode" name="barcode" value={form.barcode} onChange={handleChange} required />
          </div>
          <div className="col-lg-6">
            <label htmlFor="txtDescription" className="form-label">Descripción</label>
            <input type="text" className="form-control" id="txtDescription" name="description" value={form.description} onChange={handleChange} required />
          </div>
          <div className="col-lg-6">
            <label htmlFor="txtBrand" className="form-label">Marca</label>
            <input type="text" className="form-control" id="txtBrand" name="brand" value={form.brand} onChange={handleChange} required />
          </div>
          <div className="col-lg-6">
            <label htmlFor="txtCategory" className="form-label">Categoría</label>
            <input type="text" className="form-control" id="txtCategory" name="category" value={form.category} onChange={handleChange} required />
          </div>
          <div className="col-lg-6">
            <label htmlFor="txtCost" className="form-label">Costo</label>
            <input type="number" className="form-control" id="txtCost" name="cost" value={form.cost} onChange={handleChange} required />
          </div>
          <div className="col-lg-6">
            <label htmlFor="txtPrice" className="form-label">Precio</label>
            <input type="number" className="form-control" id="txtPrice" name="price" value={form.price} onChange={handleChange} required />
          </div>
          <div className="col-lg-6">
            <label htmlFor="txtStock" className="form-label">Stock</label>
            <input type="number" className="form-control" id="txtStock" name="stock" value={form.stock} onChange={handleChange} required />
          </div>
          <div className="col-lg-6">
            <label htmlFor="txtExpiredDay" className="form-label">Fecha de expiración</label>
            <input type="date" className="form-control" id="txtExpiredDay" name="expiredDay" value={form.expiredDay ? form.expiredDay.split('T')[0] : ''} onChange={handleChange} required />
          </div>
          <div className="col-lg-12 mt-3">
            <button type="submit" className="btn btn-primary me-2">{productToEdit ? 'Actualizar' : 'Guardar'}</button>
            {productToEdit && <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>}
          </div>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;