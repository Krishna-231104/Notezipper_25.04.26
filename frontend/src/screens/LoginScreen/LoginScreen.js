import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import { login } from "../../actions/userActions";
import MainScreen from "../../components/MainScreen";

function LoginScreen({ history }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const userLogin = useSelector((state) => state.userLogin);
  const { loading, error, userInfo } = userLogin;

  useEffect(() => {
    if (userInfo) history.push("/mynotes");
  }, [history, userInfo]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login(email, password));
  };

  return (
    <MainScreen title="Login">
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>👋 Welcome Back</div>
          <div style={styles.cardBody}>
            {error && <ErrorMessage variant="danger">{error}</ErrorMessage>}
            {loading && <Loading />}
            <form onSubmit={submitHandler}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  value={email}
                  placeholder="Enter email"
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                  onFocus={(e) => (e.target.style.borderColor = "#a855f7")}
                  onBlur={(e) => (e.target.style.borderColor = "#3a3a5c")}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  value={password}
                  placeholder="Enter password"
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                  onFocus={(e) => (e.target.style.borderColor = "#a855f7")}
                  onBlur={(e) => (e.target.style.borderColor = "#3a3a5c")}
                />
              </div>
              <button type="submit" style={styles.submitBtn}>
                Login
              </button>
            </form>
            {/* ✅ Fixed: added link content */}
            <p style={styles.linkText}>
              Don't have an account?{" "}
              <Link to="/register" style={styles.link}>
                Register Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </MainScreen>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    background: "#1a1a2e",
    border: "1px solid #3a3a5c",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 8px 32px rgba(124, 58, 237, 0.2)",
    width: "100%",
    maxWidth: "480px",
  },
  cardHeader: {
    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
    color: "#fff",
    padding: "16px 24px",
    fontSize: "20px",
    fontWeight: "600",
  },
  cardBody: {
    padding: "32px",
  },
  formGroup: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    color: "#c4b5fd",
    marginBottom: "8px",
    fontWeight: "500",
    fontSize: "14px",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    background: "#0f0f1a",
    border: "1px solid #3a3a5c",
    borderRadius: "10px",
    color: "#e2e8f0",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  },
  submitBtn: {
    width: "100%",
    padding: "13px",
    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
  },
  linkText: {
    color: "#6b7280",
    marginTop: "20px",
    textAlign: "center",
    fontSize: "14px",
  },
  link: {
    color: "#a855f7",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default LoginScreen;