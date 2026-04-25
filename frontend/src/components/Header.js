import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import { logout } from "../actions/userActions";

function Header({ setSearch }) {
  const dispatch = useDispatch();
  const history = useHistory();
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const logoutHandler = () => {
    dispatch(logout());
    history.push("/");
  };

  useEffect(() => {}, [userInfo]);

  return (
    <nav style={styles.navbar}>
      <div style={styles.brand} onClick={() => history.push("/")}>
        📝 NoteVault
      </div>

      {userInfo && (
        <input
          type="text"
          placeholder="🔍 Search notes..."
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />
      )}

      <div style={styles.navLinks}>
        {userInfo ? (
          <>
            <button
              style={styles.navBtn}
              onClick={() => history.push("/mynotes")}
            >
              My Notes
            </button>
            <div style={styles.dropdown}>
              <button style={styles.profileBtn}>
                👤 {userInfo.name}
              </button>
              <div style={styles.dropdownMenu}>
                <div
                  style={styles.dropdownItem}
                  onClick={() => history.push("/profile")}
                >
                  My Profile
                </div>
                <div
                  style={styles.dropdownItem}
                  onClick={logoutHandler}
                >
                  Logout
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <button
              style={styles.navBtn}
              onClick={() => history.push("/login")}
            >
              Login
            </button>
            <button
              style={styles.navBtnOutline}
              onClick={() => history.push("/register")}
            >
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 32px",
    background: "linear-gradient(135deg, #1a1a2e, #2d1b69)",
    borderBottom: "1px solid #3a3a5c",
    boxShadow: "0 4px 20px rgba(124, 58, 237, 0.3)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  brand: {
    color: "#a855f7",
    fontSize: "22px",
    fontWeight: "700",
    cursor: "pointer",
    letterSpacing: "1px",
  },
  searchInput: {
    padding: "10px 18px",
    borderRadius: "25px",
    border: "1px solid #3a3a5c",
    background: "#0f0f1a",
    color: "#e2e8f0",
    fontSize: "14px",
    outline: "none",
    width: "280px",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  navBtn: {
    padding: "9px 20px",
    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  navBtnOutline: {
    padding: "9px 20px",
    background: "transparent",
    color: "#a855f7",
    border: "2px solid #a855f7",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  profileBtn: {
    padding: "9px 20px",
    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  dropdown: {
    position: "relative",
    display: "inline-block",
  },
  dropdownMenu: {
    display: "none",
    position: "absolute",
    right: 0,
    top: "110%",
    background: "#1a1a2e",
    border: "1px solid #3a3a5c",
    borderRadius: "10px",
    minWidth: "150px",
    zIndex: 999,
    overflow: "hidden",
  },
  dropdownItem: {
    padding: "12px 18px",
    color: "#e2e8f0",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default Header;