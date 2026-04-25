import React from "react";
import { Container, Row } from "react-bootstrap";

function MainScreen({ children, title }) {
  return (
    <div style={styles.mainback}>
      <Container>
        <Row>
          <div style={styles.page}>
            {title && (
              <>
                <h1 style={styles.heading}>{title}</h1>
                <hr style={styles.divider} />
              </>
            )}
            {children}
          </div>
        </Row>
      </Container>
    </div>
  );
}

const styles = {
  mainback: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)",
    paddingTop: "40px",
    paddingBottom: "60px",
  },
  page: {
    width: "100%",
    padding: "20px 10px",
  },
  heading: {
    color: "#a855f7",
    fontWeight: "700",
    fontSize: "28px",
    letterSpacing: "1px",
    textTransform: "uppercase",
    textShadow: "0 0 20px rgba(168, 85, 247, 0.4)",
    marginBottom: "10px",
  },
  divider: {
    border: "none",
    height: "2px",
    background: "linear-gradient(90deg, #7c3aed, #a855f7, transparent)",
    marginBottom: "30px",
    opacity: 1,
  },
};

export default MainScreen;