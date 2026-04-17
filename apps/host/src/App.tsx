import React, { Suspense } from "react";

const RemoteApp = React.lazy(() =>
  import("remote/App").catch(() => {
    return {
      default: () => (
        <div style={{ padding: "20px", color: "#d32f2f", textAlign: "center" }}>
          ⚠️ Failed to load remote module. Make sure the remote app is running on port 3001.
        </div>
      ),
    };
  })
);

export default function App() {
  return (
    <div style={{
      padding: "20px",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      gap: "20px"
    }}>
      <header style={{
        background: "white",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
      }}>
        <h1 style={{ color: "#667eea", marginBottom: "10px" }}>Host Application</h1>
        <p style={{ color: "#666" }}>
          This is the host (shell) application that dynamically loads components from the remote application.
        </p>
      </header>

      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
      }}>
        <h2 style={{ color: "#667eea", marginBottom: "15px" }}>Remote Module Content</h2>
        <Suspense
          fallback={
            <div style={{
              padding: "20px",
              textAlign: "center",
              color: "#666"
            }}>
              Loading remote module...
            </div>
          }
        >
          <RemoteApp />
        </Suspense>
      </div>

      <footer style={{
        background: "white",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        textAlign: "center",
        color: "#666"
      }}>
        <p>Module Federation in action • Host and Remote running independently</p>
      </footer>
    </div>
  );
}
