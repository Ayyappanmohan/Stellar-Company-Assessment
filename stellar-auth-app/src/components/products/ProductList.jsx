import React, { useEffect, useState } from 'react';
import API from '../../api/axios';
// Change this import line:
import AddProduct from './AddProduct';


const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await API.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error('Delete failed.', err);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/products/${editingProduct._id}`, editingProduct);
      setEditingProduct(null);
      fetchProducts();
    } catch (err) {
      console.error('Update failed.', err);
    }
  };

  const handleChange = (e) => {
    setEditingProduct({ ...editingProduct, [e.target.name]: e.target.value });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="product-container">
      <h2>Product List</h2>
      <button onClick={handleLogout}>Logout</button>

      <AddProduct onProductAdded={fetchProducts} />

      {editingProduct && (
        <form onSubmit={handleUpdate}>
          <h3>Edit Product</h3>
          <input
            type="text"
            name="name"
            value={editingProduct.name}
            onChange={handleChange}
            required
          />
          <br />
          <input
            type="number"
            name="price"
            value={editingProduct.price}
            onChange={handleChange}
          />
          <br />
          <textarea
            name="description"
            value={editingProduct.description}
            onChange={handleChange}
          />
          <br />
          <button type="submit">Update</button>
          <button type="button" onClick={() => setEditingProduct(null)}>Cancel</button>
        </form>
      )}

      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <ul className="product-list">
          {products.map((p) => (
            <li key={p._id} className="product-card">
              <strong>{p.name}</strong> - ${p.price}
              <br />
              {p.description}
              <br />
              <button onClick={() => setEditingProduct(p)}>Edit</button>
              <button onClick={() => handleDelete(p._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductList;