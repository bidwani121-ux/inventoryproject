import React, { useState } from "react";

type Item = {
  id: number;
  name: string;
  sourceQty: number;
  destQty: number;
  status: string;
};

const SyncPreview = () => {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: "Item A", sourceQty: 10, destQty: 8, status: "Mismatch" },
    { id: 2, name: "Item B", sourceQty: 5, destQty: 5, status: "Match" },
    { id: 3, name: "Item C", sourceQty: 7, destQty: 3, status: "Mismatch" }
  ]);

  const refreshData = () => {
    console.log("Refreshing...");
    // later connect API here
  };

  const handleCommit = () => {
    alert("Changes committed!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Sync Preview</h1>

      <button
        onClick={refreshData}
        style={{
          padding: "8px 16px",
          marginBottom: "20px",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Refresh
      </button>

      {items.length === 0 ? (
        <p>No preview data available</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left"
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f3f4f6" }}>
              <th style={thStyle}>Item Name</th>
              <th style={thStyle}>Source Qty</th>
              <th style={thStyle}>Destination Qty</th>
              <th style={thStyle}>Status</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                style={{
                  backgroundColor:
                    item.status === "Mismatch" ? "#fee2e2" : "#dcfce7"
                }}
              >
                <td style={tdStyle}>{item.name}</td>
                <td style={tdStyle}>{item.sourceQty}</td>
                <td style={tdStyle}>{item.destQty}</td>
                <td style={tdStyle}>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button
        onClick={handleCommit}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#10b981",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Approve & Commit
      </button>
    </div>
  );
};

const thStyle = {
  padding: "10px",
  borderBottom: "1px solid #ccc"
};

const tdStyle = {
  padding: "10px",
  borderBottom: "1px solid #eee"
};

export default SyncPreview;