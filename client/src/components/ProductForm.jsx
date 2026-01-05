import { useState } from 'react';
import './ProductForm.css';

function ProductForm({ onGenerate, loading }) {
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (productName.trim() && category.trim()) {
      onGenerate(productName.trim(), category.trim());
    }
  };

  return (
    <div className="product-form-container">
      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="productName">Product Name</label>
          <input
            type="text"
            id="productName"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="e.g., Wireless Headphones"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            type="text"
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g., Electronics"
            required
            disabled={loading}
          />
        </div>

        <button 
          type="submit" 
          className="generate-button"
          disabled={loading || !productName.trim() || !category.trim()}
        >
          {loading ? 'Generating...' : '✨ Generate Details'}
        </button>
      </form>
    </div>
  );
}

export default ProductForm;
