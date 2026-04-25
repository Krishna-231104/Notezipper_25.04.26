import React, { useEffect, useState } from "react";
import MainScreen from "../../components/MainScreen";
import { useDispatch, useSelector } from "react-redux";
import { createNoteAction } from "../../actions/notesActions";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import ReactMarkdown from "react-markdown";

function CreateNote({ history }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  const dispatch = useDispatch();

  const noteCreate = useSelector((state) => state.noteCreate);
  const { loading, error, note } = noteCreate;

  const resetHandler = () => {
    setTitle("");
    setCategory("");
    setContent("");
  };

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(createNoteAction(title, content, category));
    if (!title || !content || !category) return;
    resetHandler();
    history.push("/mynotes");
  };

  useEffect(() => {}, []);

  return (
    <MainScreen title="Create a Note">
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          ✏️ Create a New Note
        </div>
        <div style={styles.cardBody}>
          {error && <ErrorMessage variant="danger">{error}</ErrorMessage>}

          <form onSubmit={submitHandler}>
            {/* Title */}
            <div style={styles.formGroup}>
              <label style={styles.label}>Title</label>
              <input
                type="text"
                value={title}
                placeholder="Enter the title"
                onChange={(e) => setTitle(e.target.value)}
                style={styles.input}
                onFocus={(e) => (e.target.style.borderColor = "#a855f7")}
                onBlur={(e) => (e.target.style.borderColor = "#3a3a5c")}
              />
            </div>

            {/* Content */}
            <div style={styles.formGroup}>
              <label style={styles.label}>Content</label>
              <textarea
                value={content}
                placeholder="Enter the content (supports Markdown)"
                rows={5}
                onChange={(e) => setContent(e.target.value)}
                style={{ ...styles.input, resize: "vertical" }}
                onFocus={(e) => (e.target.style.borderColor = "#a855f7")}
                onBlur={(e) => (e.target.style.borderColor = "#3a3a5c")}
              />
            </div>

            {/* Markdown Preview */}
            {content && (
              <div style={styles.preview}>
                <div style={styles.previewHeader}>📄 Preview</div>
                <div style={styles.previewBody}>
                  <ReactMarkdown>{content}</ReactMarkdown>
                </div>
              </div>
            )}

            {/* Category */}
            <div style={styles.formGroup}>
              <label style={styles.label}>Category</label>
              <input
                type="text"
                value={category}
                placeholder="Enter the category"
                onChange={(e) => setCategory(e.target.value)}
                style={styles.input}
                onFocus={(e) => (e.target.style.borderColor = "#a855f7")}
                onBlur={(e) => (e.target.style.borderColor = "#3a3a5c")}
              />
            </div>

            {loading && <Loading size={50} />}

            {/* Buttons */}
            <div style={styles.buttonGroup}>
              <button type="submit" style={styles.submitBtn}
                onMouseOver={(e) => (e.target.style.background = "#9333ea")}
                onMouseOut={(e) => (e.target.style.background = "linear-gradient(135deg, #7c3aed, #a855f7)")}
              >
                ✅ Create Note
              </button>
              <button
                type="button"
                onClick={resetHandler}
                style={styles.resetBtn}
                onMouseOver={(e) => (e.target.style.background = "#6b2fa0")}
                onMouseOut={(e) => (e.target.style.background = "transparent")}
              >
                🔄 Reset Fields
              </button>
            </div>
          </form>
        </div>

        <div style={styles.cardFooter}>
          🗓️ Creating on — {new Date().toLocaleDateString()}
        </div>
      </div>
    </MainScreen>
  );
}

const styles = {
  card: {
    background: "#1a1a2e",
    border: "1px solid #3a3a5c",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 8px 32px rgba(124, 58, 237, 0.2)",
  },
  cardHeader: {
    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
    color: "#fff",
    padding: "16px 24px",
    fontSize: "18px",
    fontWeight: "600",
    letterSpacing: "0.5px",
  },
  cardBody: {
    padding: "28px",
    background: "#1a1a2e",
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
    letterSpacing: "0.5px",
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
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  },
  preview: {
    marginBottom: "20px",
    border: "1px solid #3a3a5c",
    borderRadius: "10px",
    overflow: "hidden",
  },
  previewHeader: {
    background: "#2d2d4e",
    color: "#c4b5fd",
    padding: "10px 16px",
    fontSize: "14px",
    fontWeight: "600",
  },
  previewBody: {
    padding: "16px",
    color: "#e2e8f0",
    background: "#0f0f1a",
  },
  buttonGroup: {
    display: "flex",
    gap: "12px",
    marginTop: "24px",
  },
  submitBtn: {
    padding: "12px 28px",
    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  resetBtn: {
    padding: "12px 28px",
    background: "transparent",
    color: "#a855f7",
    border: "2px solid #a855f7",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  cardFooter: {
    background: "#0f0f1a",
    color: "#6b7280",
    padding: "12px 24px",
    fontSize: "13px",
    borderTop: "1px solid #3a3a5c",
  },
};

export default CreateNote;