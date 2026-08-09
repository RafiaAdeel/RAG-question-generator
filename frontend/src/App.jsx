import { useState } from "react";
import axios from "axios";

export default function App() {
  const [file, setFile] = useState(null);
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState("Medium");
  const [questions, setQuestions] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!file) return setError("Please select a PDF file first!");
    setError("");
    setQuestions("");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/upload?num_questions=${numQuestions}&difficulty=${difficulty}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setQuestions(res.data.questions);
    } catch (err) {
      setError("Something went wrong. Make sure your backend is running!");
    } finally {
      setLoading(false);
    }
  };

  const formatQuestions = (text) => {
    return text.split("\n").filter((line) => line.trim() !== "");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#fff", fontFamily: "'Segoe UI', sans-serif" }}>

      {/* Header */}
      <div style={{ textAlign: "center", padding: "56px 20px 32px" }}>
        <div style={{ fontSize: "2rem", marginBottom: "1px" }}>📄</div>
       <h1 style={{
  fontSize: "2.4rem", fontWeight: "800", marginBottom: "10px",
  background: "linear-gradient(135deg, #a78bfa, #6366f1)",
  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  lineHeight: "1.3", paddingBottom: "4px"
}}>
  RAG Question Generator
</h1>
        <p style={{ color: "#666", fontSize: "1rem", maxWidth: "420px", margin: "0 auto" }}>
          Upload your notes or PDF and get AI-generated questions instantly
        </p>
      </div>

      {/* Main Card */}
      <div style={{
        maxWidth: "620px", margin: "0 auto 40px", background: "#13131a",
        borderRadius: "20px", padding: "36px",
        border: "1px solid #1e1e2e",
        boxShadow: "0 8px 32px rgba(99, 102, 241, 0.1)"
      }}>

        {/* File Upload */}
        <div style={{ marginBottom: "24px" }}>
          <label style={{ display: "block", marginBottom: "8px", color: "#888", fontSize: "0.85rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Upload PDF
          </label>
          <div style={{
            border: "2px dashed #2a2a3e", borderRadius: "12px",
            padding: "24px", textAlign: "center", background: "#0f0f18",
            borderColor: file ? "#6366f1" : "#2a2a3e"
          }}>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setFile(e.target.files[0])}
              style={{ display: "none" }}
              id="fileInput"
            />
            <label htmlFor="fileInput" style={{ cursor: "pointer" }}>
              {file ? (
                <div>
                  <div style={{ fontSize: "2rem", marginBottom: "8px" }}>✅</div>
                  <p style={{ color: "#a78bfa", fontWeight: "600", margin: "0" }}>{file.name}</p>
                  <p style={{ color: "#555", fontSize: "0.8rem", margin: "4px 0 0" }}>Click to change file</p>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: "2rem", marginBottom: "8px" }}>📂</div>
                  <p style={{ color: "#888", margin: "0" }}>Click to upload your PDF</p>
                  <p style={{ color: "#555", fontSize: "0.8rem", margin: "4px 0 0" }}>Only .pdf files supported</p>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Number of Questions */}
        <div style={{ marginBottom: "24px" }}>
          <label style={{ display: "block", marginBottom: "8px", color: "#888", fontSize: "0.85rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Number of Questions
          </label>
          <input
            type="number"
            min="1"
            max="20"
            value={numQuestions}
            onChange={(e) => setNumQuestions(e.target.value)}
            placeholder="Enter number e.g. 5"
            style={{
              width: "100%", padding: "14px 16px", background: "#0f0f18",
              border: "1px solid #2a2a3e", borderRadius: "12px",
              color: "#fff", fontSize: "1rem", outline: "none",
              boxSizing: "border-box"
            }}
          />
        </div>

        {/* Difficulty */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ display: "block", marginBottom: "8px", color: "#888", fontSize: "0.85rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Difficulty Level
          </label>
          <div style={{ display: "flex", gap: "10px" }}>
            {["Easy", "Medium", "Hard"].map((level) => (
              <button
                key={level}
                onClick={() => setDifficulty(level)}
                style={{
                  flex: 1, padding: "12px",
                  background: difficulty === level ? "#6366f1" : "#0f0f18",
                  color: difficulty === level ? "#fff" : "#666",
                  border: `1px solid ${difficulty === level ? "#6366f1" : "#2a2a3e"}`,
                  borderRadius: "10px", cursor: "pointer",
                  fontWeight: difficulty === level ? "700" : "400",
                  fontSize: "0.9rem", transition: "all 0.2s"
                }}
              >
                {level === "Easy" ? "🟢 Easy" : level === "Medium" ? "🟡 Medium" : "🔴 Hard"}
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            width: "100%", padding: "16px",
            background: loading ? "#1e1e2e" : "linear-gradient(135deg, #6366f1, #a78bfa)",
            color: loading ? "#555" : "#fff",
            border: "none", borderRadius: "12px",
            fontSize: "1rem", fontWeight: "700", cursor: loading ? "not-allowed" : "pointer",
            transition: "all 0.2s", letterSpacing: "0.02em"
          }}
        >
          {loading ? "⏳ Generating Questions..." : "✨ Generate Questions"}
        </button>

        {/* Error */}
        {error && (
          <div style={{
            marginTop: "16px", padding: "12px 16px",
            background: "#2a1515", borderRadius: "10px",
            border: "1px solid #ef444430", color: "#ef4444",
            fontSize: "0.9rem", textAlign: "center"
          }}>
            ⚠️ {error}
          </div>
        )}
      </div>

      {/* Questions Output */}
      {questions && (
        <div style={{
          maxWidth: "620px", margin: "0 auto 60px", background: "#13131a",
          borderRadius: "20px", padding: "36px",
          border: "1px solid #1e1e2e",
          boxShadow: "0 8px 32px rgba(99, 102, 241, 0.1)"
        }}>
          <h2 style={{
            marginBottom: "24px", fontSize: "1.1rem", color: "#a78bfa",
            textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "700"
          }}>
            🎯 Generated Questions
          </h2>
          {formatQuestions(questions).map((q, i) => (
            <div key={i} style={{
              padding: "16px 18px", marginBottom: "12px",
              background: "#0f0f18", borderRadius: "12px",
              borderLeft: "3px solid #6366f1", lineHeight: "1.7",
              color: "#ccc", fontSize: "0.95rem"
            }}>
              {q}
            </div>
          ))}
        </div>
      )}

    </div>
  );
}