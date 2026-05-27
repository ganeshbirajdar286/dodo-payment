import { useSearchParams, Link } from "react-router-dom";

function Success() {

  const [searchParams] = useSearchParams();

  const paymentId =
    searchParams.get("payment_id");

  const status =
    searchParams.get("status");

  const email =
    searchParams.get("email");

  const maskedPaymentId =
    paymentId?.slice(0, 12) + "****";

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <div style={styles.icon}>
          ✓
        </div>

        <h1 style={styles.title}>
          Payment Successful
        </h1>

        <p style={styles.subtitle}>
          Thank you for your purchase.
        </p>

        <div style={styles.infoBox}>

          <div style={styles.row}>
            <span>Status</span>
            <span style={styles.success}>
              {status}
            </span>
          </div>

          <div style={styles.row}>
            <span>Email</span>
            <span>{email}</span>
          </div>

          <div style={styles.row}>
            <span>Payment ID</span>
            <span>{maskedPaymentId}</span>
          </div>

        </div>

        <Link to="/" style={styles.button}>
          Continue Shopping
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
      "linear-gradient(135deg,#0f172a,#111827)",
    padding: "20px",
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "500px",
    textAlign: "center",
    boxShadow:
      "0 10px 30px rgba(0,0,0,0.2)",
  },

  icon: {
    width: "90px",
    height: "90px",
    margin: "0 auto",
    borderRadius: "50%",
    background: "#22c55e",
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

  infoBox: {
    marginTop: "30px",
    background: "#f3f4f6",
    padding: "20px",
    borderRadius: "12px",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
    fontSize: "16px",
  },

  success: {
    color: "#16a34a",
    fontWeight: "bold",
  },

  button: {
    marginTop: "25px",
    display: "inline-block",
    background: "black",
    color: "white",
    padding: "14px 28px",
    borderRadius: "10px",
    textDecoration: "none",
  },
};

export default Success;