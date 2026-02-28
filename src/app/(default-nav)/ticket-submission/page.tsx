"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";

const FeedbackForm: React.FC = () => {
  const [type, setType] = useState<"feature" | "bug" | "">("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const selected = Array.from(e.target.files);
    const updated = [...files, ...selected];

    if (updated.length > 5) {
      alert("You can upload up to 5 files only.");
      return;
    }

    setFiles(updated);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!type || !description) {
      alert("Please complete all required fields.");
      return;
    }

    alert("Form submitted!");
    setType("");
    setDescription("");
    setFiles([]);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Submit a Request</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Question 1 */}
          <div>
            <label style={styles.label}>
              1. Are you making a feature request or a bug report?
            </label>

            <div style={styles.radioGroup}>
              <label style={styles.radioCard(type === "feature")}>
                <input
                  type="radio"
                  value="feature"
                  checked={type === "feature"}
                  onChange={() => setType("feature")}
                  hidden
                />
                🚀 Feature Request
              </label>

              <label style={styles.radioCard(type === "bug")}>
                <input
                  type="radio"
                  value="bug"
                  checked={type === "bug"}
                  onChange={() => setType("bug")}
                  hidden
                />
                🐞 Bug Report
              </label>
            </div>
          </div>

          {/* Question 2 */}
          <div>
            <label style={styles.label}>
              2. Please describe the feature request/bug
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue or feature..."
              style={styles.textarea}
            />
          </div>

          {/* Question 3 */}
          <div>
            <label style={styles.label}>
              3. Provide supporting images (max 5)
            </label>

            {files.length < 5 && (
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                style={styles.fileInput}
              />
            )}

            {files.length > 0 && (
              <ul style={styles.fileList}>
                {files.map((file, index) => (
                  <li key={index} style={styles.fileItem}>
                    📎 {file.name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button type="submit" style={styles.button}>
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#000", // Matches your black site
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  } as React.CSSProperties,

  card: {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.1)",
    padding: "40px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "600px",
    color: "white",
  } as React.CSSProperties,

  title: {
    marginBottom: "30px",
    fontSize: "24px",
    fontWeight: 600,
  } as React.CSSProperties,

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "28px",
  } as React.CSSProperties,

  label: {
    display: "block",
    marginBottom: "10px",
    fontWeight: 500,
    color: "#ccc",
  } as React.CSSProperties,

  radioGroup: {
    display: "flex",
    gap: "15px",
  } as React.CSSProperties,

  radioCard: (active: boolean) =>
    ({
      padding: "12px 18px",
      borderRadius: "12px",
      border: active
        ? "2px solid #3b82f6"
        : "1px solid rgba(255,255,255,0.2)",
      background: active
        ? "rgba(59,130,246,0.15)"
        : "rgba(255,255,255,0.03)",
      cursor: "pointer",
      transition: "0.2s ease",
      fontWeight: 500,
    } as React.CSSProperties),

  textarea: {
    width: "100%",
    minHeight: "130px",
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    fontSize: "14px",
    resize: "vertical",
    outline: "none",
  } as React.CSSProperties,

  fileInput: {
    marginTop: "10px",
    color: "white",
  } as React.CSSProperties,

  fileList: {
    marginTop: "10px",
    listStyle: "none",
    padding: 0,
    fontSize: "14px",
    color: "#aaa",
  } as React.CSSProperties,

  fileItem: {
    marginBottom: "6px",
  } as React.CSSProperties,

  button: {
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(90deg, #3b82f6, #6366f1)",
    color: "white",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "0.2s ease",
  } as React.CSSProperties,
};
