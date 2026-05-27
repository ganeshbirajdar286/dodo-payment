import { Link } from "react-router-dom";

function Cancel() {

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <div style={styles.icon}>
          ✕
        </div>

        <h1 style={styles.title}>
          Payment Cancelled
        </h1>

        <p style={styles.subtitle}>
          Your payment was not completed.
        </p>

        <Link to="/" style={styles.button}>
          Back To Store
        </Link>

      </div>
    </div>
  );
}

const styles = {

  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg,#1f2937,#111827)",
    padding: "20px",
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "500px",
    textAlign: "center",
  },

  icon: {
    width: "90px",
    height: "90px",
    margin: "0 auto",
    borderRadius: "50%",
    background: "#ef4444",
    color: "white",
    fontSize: "50px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    marginTop: "25px",
    fontSize: "36px",
  },

  subtitle: {
    color: "#666",
    marginTop: "10px",
  },

  button: {
    marginTop: "30px",
    display: "inline-block",
    background: "black",
    color: "white",
    padding: "14px 28px",
    borderRadius: "10px",
    textDecoration: "none",
  },
};

export default Cancel;