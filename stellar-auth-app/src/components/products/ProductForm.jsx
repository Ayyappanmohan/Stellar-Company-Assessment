import React, { useState, useEffect } from 'react';

const ProductForm = ({ onSubmit, selectedProduct, cancelEdit }) => {
  const [product, setProduct] = useState({ name: '', price: '' });

  useEffect(() => {
    if (selectedProduct) {
      setProduct(selectedProduct);
    }
  }, [selectedProduct]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!product.name || !product.price) return;
    onSubmit(product);
    setProduct({ name: '', price: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h3>{selectedProduct ? 'Edit Product' : 'Add Product'}</h3>
      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={product.name}
        onChange={handleChange}
      />
      <input
        type="number"
        name="price"
        placeholder="Price"
        value={product.price}
        onChange={handleChange}
      />
      <button type="submit">{selectedProduct ? 'Update' : 'Add'}</button>
      {selectedProduct && <button type="button" onClick={cancelEdit}>Cancel</button>}
    </form>
  );
};

export default ProductForm;
