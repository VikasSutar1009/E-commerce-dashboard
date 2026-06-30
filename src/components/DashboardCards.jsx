import "../styles/Dashboard.css";

function DashboardCards({ products }) {
  return (
    <div className="cards">
      <div className="card">
        <h3>Total Products</h3>
        <p>{products.length}</p>
      </div>

      <div className="card">
        <h3>Total Categories</h3>
        <p>
          {
            new Set(
              products.map((item) => item.category)
            ).size
          }
        </p>
      </div>

      <div className="card">
        <h3>Average Price</h3>
        <p>
          $
          {(
            products.reduce(
              (acc, item) => acc + item.price,
              0
            ) / products.length
          ).toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default DashboardCards;