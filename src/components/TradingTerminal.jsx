// components/TradingTerminal.jsx
import React, { useState } from "react";

export default function TradingTerminal({
  onPlaceOrder,
  onUndo,
  pendingOrders,
  isUndoDisabled,
}) {
  // Local state for the form inputs
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (type) => {
    // Basic frontend validation before hitting our OOP logic
    if (!symbol || quantity <= 0 || price <= 0) {
      alert("Please enter a valid symbol, positive quantity, and price.");
      return;
    }

    // Pass the data up to Dashboard.jsx to enter the Queue
    onPlaceOrder(symbol, type, Number(quantity), Number(price));

    // Clear the form
    setSymbol("");
    setQuantity("");
    setPrice("");
  };

  return (
    <div
      className="trading-terminal"
      style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "8px" }}
    >
      <h3>Trading Terminal</h3>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginBottom: "15px",
        }}
      >
        <input
          type="text"
          placeholder="Stock Symbol (e.g. AAPL)"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value.toUpperCase())}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <input
          type="number"
          placeholder="Current Market Price ($)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() => handleSubmit("BUY")}
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "10px",
            border: "none",
            cursor: "pointer",
            flex: 1,
          }}
        >
          QUEUE BUY ORDER
        </button>
        <button
          onClick={() => handleSubmit("SELL")}
          style={{
            backgroundColor: "#f44336",
            color: "white",
            padding: "10px",
            border: "none",
            cursor: "pointer",
            flex: 1,
          }}
        >
          QUEUE SELL ORDER
        </button>
      </div>

      <hr style={{ margin: "20px 0" }} />

      {/* LIFO STACK INTERFACE */}
      <div>
        <button
          onClick={onUndo}
          disabled={isUndoDisabled}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: isUndoDisabled ? "#ccc" : "#ff9800",
            border: "none",
            cursor: isUndoDisabled ? "not-allowed" : "pointer",
          }}
        >
          Undo Last Transaction (Pop Stack)
        </button>
      </div>

      {/* FIFO QUEUE VISUALIZATION */}
      <div
        style={{
          marginTop: "20px",
          backgroundColor: "#f9f9f9",
          padding: "10px",
          borderRadius: "4px",
        }}
      >
        <h4 style={{ margin: "0 0 10px 0" }}>
          Pending Queue ({pendingOrders.length})
        </h4>
        <ul
          style={{
            listStyleType: "none",
            padding: 0,
            margin: 0,
            fontSize: "14px",
          }}
        >
          {pendingOrders.length === 0 ? <li>No pending orders.</li> : null}
          {pendingOrders.map((order) => (
            <li
              key={order.transactionId}
              style={{ borderBottom: "1px solid #ddd", padding: "5px 0" }}
            >
              <span
                style={{
                  fontWeight: "bold",
                  color: order.type === "BUY" ? "green" : "red",
                }}
              >
                {order.type}
              </span>{" "}
              {order.quantity} shares of {order.stockSymbol}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
