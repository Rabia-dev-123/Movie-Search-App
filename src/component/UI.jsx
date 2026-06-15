export function Spinner() {
    return (
        <div style={{
            width: "40px",
            height: "40px",
            border: "4px solid #ccc",
            borderTop: "4px solid #333",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
            margin: "20px auto"
        }}>
            <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    )
}

export function ErrorMessage({ message }) {
    return (
        <div style={{
            backgroundColor: "#fff3f3",
            border: "1px solid #ffcccc",
            borderRadius: "8px",
            padding: "12px 16px",
            color: "#cc0000",
            margin: "16px 0"
        }}>
            ⚠️ {message}
        </div>
    )
}