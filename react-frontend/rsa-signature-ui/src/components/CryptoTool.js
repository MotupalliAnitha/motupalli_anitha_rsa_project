import React, { useState } from "react";
import axios from "axios";

function CryptoTool() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!message.trim()) {
      alert("Please enter a message");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:8080/api/crypto/process",
        { message }
      );
      setResult(res.data);
    } catch (err) {
      alert("Error connecting backend");
    } finally {
      setLoading(false);
    }
  };

  const copy = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>RSA Digital Signature</h2>

      <div style={styles.card}>
        <textarea
          placeholder="Enter your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.textarea}
        />

        <button onClick={handleSubmit} style={styles.button}>
          {loading ? "Processing..." : "Generate & Sign"}
        </button>
      </div>

      {result && (
        <div style={styles.resultCard}>
          <Section title="Public Key" value={result.publicKey} onCopy={copy} />
          <Section title="Private Key" value={result.privateKey} onCopy={copy} />
          <Section title="Signature" value={result.signature} onCopy={copy} />

          <div style={styles.verify}>
            <strong>Verification: </strong>
            <span
              style={{
                color:
                  result.verification === "Signature Valid"
                    ? "green"
                    : "red",
              }}
            >
              {result.verification}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, value, onCopy }) {
  return (
    <div style={styles.section}>
      <div style={styles.sectionHeader}>
        <h4>{title}</h4>
        <button onClick={() => onCopy(value)} style={styles.copyBtn}>
          Copy
        </button>
      </div>
      <pre style={styles.code}>{value}</pre>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
  },

  card: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },

  textarea: {
    width: "100%",
    height: "120px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginBottom: "15px",
  },

  button: {
    padding: "10px 16px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  resultCard: {
    marginTop: "20px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },

  section: {
    marginBottom: "15px",
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  copyBtn: {
    fontSize: "12px",
    padding: "4px 8px",
    cursor: "pointer",
  },

  code: {
    background: "#f5f5f5",
    padding: "10px",
    borderRadius: "6px",
    overflowX: "auto",
    fontSize: "12px",
  },

  verify: {
    marginTop: "10px",
    fontSize: "14px",
  },
};

export default CryptoTool;