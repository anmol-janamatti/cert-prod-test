import { useState } from "react";

function App() {
  const [certId, setCertId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const verifyCertificate = async () => {
    if (!certId.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      console.log(process.env.REACT_APP_lambda_api_key);
      const response = await fetch(
        `https://579kjs1t4j.execute-api.us-east-1.amazonaws.com/prod/verify/${certId.toUpperCase()}`,
         {
    headers: {
      "x-api-key":
        process.env.REACT_APP_lambda_api_key
    }
  }
      );

      const data = await response.json();

      if (!response.ok || !data.valid) {
        setError(data.message || "Certificate not found");
      } else {
        setResult(data.data);
      }
    } catch (err) {
      setError("Unable to verify certificate");
    }

    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>CertVerify</div>

        <h1 style={styles.heading}>
          Verify Certificate
        </h1>

        <p style={styles.subtext}>
          Enter the certificate ID to verify authenticity.
        </p>

        <div style={styles.inputContainer}>
          <input
            type="text"
            placeholder="Enter Certificate ID"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            style={styles.input}
          />

          <button
            onClick={verifyCertificate}
            style={styles.button}
          >
            {loading ? "Verifying..." : "Verify"}
          </button>
        </div>

        {error && (
          <div style={styles.errorBox}>
            ❌ {error}
          </div>
        )}

        {result && (
          <div style={styles.resultCard}>
            <div style={styles.validBadge}>
              ✅ Verified Certificate
            </div>

            <div style={styles.infoRow}>
              <span style={styles.label}>
                Recipient
              </span>
              <span style={styles.value}>
                {result.recipientName}
              </span>
            </div>

            <div style={styles.infoRow}>
              <span style={styles.label}>
                Course
              </span>
              <span style={styles.value}>
                {result.course}
              </span>
            </div>

            <div style={styles.infoRow}>
              <span style={styles.label}>
                Certificate ID
              </span>
              <span style={styles.value}>
                {result.certID}
              </span>
            </div>

            <div style={styles.infoRow}>
              <span style={styles.label}>
                Issue Date
              </span>
              <span style={styles.value}>
                {result.issueDate}
              </span>
            </div>

            <div style={styles.infoRow}>
              <span style={styles.label}>
                Issued At
              </span>
              <span style={styles.value}>
                {new Date(
                  result.issuedAt
                ).toLocaleString()}
              </span>
            </div>

            <div style={styles.status}>
              Status: {result.status}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily:
      "Inter, Arial, sans-serif",
    padding: "20px",
  },

  card: {
    width: "100%",
    maxWidth: "520px",
    background: "#ffffff",
    borderRadius: "20px",
    padding: "40px",
    boxShadow:
      "0 8px 30px rgba(0,0,0,0.06)",
  },

  logo: {
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "30px",
    color: "#111827",
  },

  heading: {
    margin: 0,
    fontSize: "32px",
    color: "#111827",
  },

  subtext: {
    marginTop: "10px",
    color: "#6b7280",
    marginBottom: "30px",
    lineHeight: 1.5,
  },

  inputContainer: {
    display: "flex",
    gap: "12px",
  },

  input: {
    flex: 1,
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    fontSize: "15px",
    outline: "none",
  },

  button: {
    padding: "14px 22px",
    border: "none",
    borderRadius: "12px",
    background: "#111827",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },

  errorBox: {
    marginTop: "24px",
    padding: "16px",
    borderRadius: "12px",
    background: "#fef2f2",
    color: "#dc2626",
    fontSize: "14px",
  },

  resultCard: {
    marginTop: "28px",
    padding: "24px",
    borderRadius: "16px",
    border: "1px solid #e5e7eb",
    background: "#fafafa",
  },

  validBadge: {
    marginBottom: "24px",
    fontWeight: "700",
    color: "#16a34a",
    fontSize: "16px",
  },

  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "16px",
    gap: "20px",
  },

  label: {
    color: "#6b7280",
    fontWeight: "500",
  },

  value: {
    color: "#111827",
    fontWeight: "600",
    textAlign: "right",
  },

  status: {
    marginTop: "20px",
    paddingTop: "20px",
    borderTop: "1px solid #e5e7eb",
    fontWeight: "600",
    color: "#111827",
  },
};

export default App;
