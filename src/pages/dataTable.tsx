import React from "react";

const data = [
  { sku: 'TEST-001', name: 'Sample Item', shopify: 10, excel: 10, total: 10, zoho: 10, status: 'match' },
  { sku: 'BOX-002', name: 'Big Box', shopify: 20, excel: 0, total: 20, zoho: 10, status: 'mismatch' }
];
interface InventoryItem {
  sku: string;
  name: string;
  shopify: number;
  excel: number;
  total: number;
  zoho: number;
  status: string;
}

function DataTable() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Data Table</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
  <tr style={{ backgroundColor: "#f5f5f5" }}>
    <th style={th}>SKU</th>
    <th style={th}>Name</th>
    <th style={th}>Shopify</th>
    <th style={th}>Excel</th>
    <th style={th}>Total</th>
    <th style={th}>Zoho</th>
    <th style={th}>Status</th>
  </tr>
</thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.sku}>
              <td style={td}>{item.sku}</td>
              <td style={td}>{item.name}</td>
              <td style={td}>{item.shopify}</td>
              <td style={td}>{item.excel}</td>
              <td style={td}>{item.total}</td>
              <td style={td}>{item.zoho}</td>
              <td style={td}>
  {item.status === 'mismatch' ? (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
      <span style={{ backgroundColor: '#ffeeba', padding: '2px 8px', borderRadius: '4px' }}>
        Mismatch
      </span>
      <button title="Edit">✏️</button>
      <button title="Accept Zoho">🔄</button>
      <button title="Delete">🗑️</button>
    </div>
  ) : (
    <span style={{ backgroundColor: '#d4edda', padding: '2px 8px', borderRadius: '4px' }}>
      Match
    </span>
  )}
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = {
  padding: '12px 15px',
  textAlign: 'left' as const,
  backgroundColor: '#f8f9fa',
  fontWeight: '600',
  borderBottom: '2px solid #dee2e6',
};

const td = {
  padding: '12px 15px',
  borderBottom: '1px solid #dee2e6',
};

export default DataTable;