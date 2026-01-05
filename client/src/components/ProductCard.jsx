import './ProductCard.css';

function ProductCard({ title, description, keywords }) {
  return (
    <div className="product-card">
      <div className="product-card-header">
        <h2 className="product-title">{title}</h2>
      </div>
      
      <div className="product-card-body">
        <p className="product-description">{description}</p>
        
        <div className="product-keywords">
          <h3>Tags</h3>
          <div className="keywords-list">
            {keywords && Array.isArray(keywords) ? keywords.map((keyword, index) => (
              <span key={index} className="keyword-tag">
                {keyword}
              </span>
            )) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
