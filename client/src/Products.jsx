import axios from "axios";
import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleBuy = async (product_id) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/checkout/onetime",
        {
          product_id: product_id,
          email: "ganesh@gmail.com",
          name: "Ganesh",
        },
      );

      window.location.assign(response.data.checkout_url);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/products");
        console.log(response.data);
        setProducts(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div style={styles.loading}>
        <h1>Loading Products...</h1>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Products Store</h1>

      <div style={styles.grid}>
        {products.map((product) => (
          <div key={product.product_id} style={styles.card}>
            <img src={product.image} alt={product.name} style={styles.image} />

            <h2 style={styles.title}>{product.name}</h2>

            <p style={styles.description}>{product.description}</p>

            <h3 style={styles.price}>
              {product.currency} {product.price}
            </h3>

            <button
              style={styles.button}
              onClick={() => handleBuy(product.product_id)}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "#f5f5f5",
    minHeight: "100vh",
  },

  heading: {
    textAlign: "center",
    marginBottom: "40px",
    fontSize: "40px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
    gap: "25px",
  },

  card: {
    background: "white",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "10px",
  },

  title: {
    marginTop: "15px",
    fontSize: "24px",
  },

  description: {
    marginTop: "10px",
    color: "#555",
  },

  price: {
    marginTop: "15px",
    color: "green",
    fontSize: "28px",
  },

  button: {
    marginTop: "15px",
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "black",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  },

  loading: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};

export default Products;
