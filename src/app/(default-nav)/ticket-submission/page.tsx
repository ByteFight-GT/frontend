"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";

const FeedbackForm: React.FC = () => {
  const [type, setType] = useState<"feature" | "bug" | "">("");
  const [description, setDescription] = useState<string>("");
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const selectedFiles = Array.from(e.target.files);

    // Combine existing files with new ones
    const updatedFiles = [...files, ...selectedFiles];

    // Limit to 5 files max
    if (updatedFiles.length > 5) {
      alert("You can only upload up to 5 files.");
      return;
    }

    setFiles(updatedFiles);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!type || !description) {
      alert("Please complete all required fields.");
      return;
    }

    console.log("Submission Data:");
    console.log("Type:", type);
    console.log("Description:", description);
    console.log("Files:", files);

    alert("Form submitted successfully!");

    // Reset form
    setType("");
    setDescription("");
    setFiles([]);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h2>Submit a Request</h2>

      <form onSubmit={handleSubmit}>
        {/* Question 1 */}
        <div style={{ marginBottom: "20px" }}>
          <label><strong>1. Are you making a feature request or a bug report?</strong></label>
          <div>
            <label>
              <input
                type="radio"
                value="feature"
                checked={type === "feature"}
                onChange={() => setType("feature")}
              />
              Feature Request
            </label>
          </div>
          <div>
            <label>
              <input
                type="radio"
                value="bug"
                checked={type === "bug"}
                onChange={() => setType("bug")}
              />
              Bug Report
            </label>
          </div>
        </div>

        {/* Question 2 */}
        <div style={{ marginBottom: "20px" }}>
          <label><strong>2. Please describe the feature request/bug</strong></label>
          <br />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            style={{ width: "100%", padding: "8px" }}
            placeholder="Enter detailed description here..."
          />
        </div>

        {/* Question 3 */}
        <div style={{ marginBottom: "20px" }}>
          <label><strong>3. Provide any supporting images (max 5)</strong></label>
          <br />
          {files.length < 5 && (
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
            />
          )}

          {files.length > 0 && (
            <ul>
              {files.map((file, index) => (
                <li key={index}>{file.name}</li>
              ))}
            </ul>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FeedbackForm;
