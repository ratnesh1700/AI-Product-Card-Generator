import { useState } from 'react';
import ProductForm from './components/ProductForm';
import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerateProduct = async (productName, category) => {
    setLoading(true);
    setError(null);
    setProductData(null);

    try {
      const response = await fetch('http://localhost:3002/api/generate-product', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productName, category }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate product details');
      }

      const data = await response.json();
      setProductData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🤖 AI Product Card Generator</h1>
        <p>Generate engaging product details with AI</p>
      </header>

      <main className="app-main">
        <ProductForm 
          onGenerate={handleGenerateProduct} 
          loading={loading}
        />

        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}

        {loading && (
          <div className="loading-message">
            <div className="spinner"></div>
            <p>Generating product details...</p>
          </div>
        )}

        {productData && !loading && (
          <ProductCard 
            title={productData.title}
            description={productData.description}
            keywords={productData.keywords}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by OpenAI GPT-3.5</p>
      </footer>
    </div>
  );
}

export default App;
