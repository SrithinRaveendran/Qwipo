// src/pages/CustomerListPage/index.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./index.css";

export default function CustomerListPage() {
  const [customers, setCustomers] = useState([]); // array of customers
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCustomers = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("http://localhost:5000/api/customers");
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} ${response.statusText}`);
        }
        const result = await response.json();
        console.log("API Response:", result); 

        let items = [];
        if (Array.isArray(result)) items = result;
        else if (Array.isArray(result.data)) items = result.data;
        else if (Array.isArray(result.customers)) items = result.customers;
        else if (Array.isArray(result.results)) items = result.results;
        else items = [];

        setCustomers(items);
      } catch (err) {
        console.error("Error fetching customers:", err);
        setError(err.message || "Unknown error");
        setCustomers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/customers/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const body = await res.text();
        throw new Error(`Delete failed: ${res.status} ${res.statusText} - ${body}`);
      }
      
      setCustomers((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Error deleting customer:", err);
      alert("Failed to delete customer. Check console for details.");
    }
  };

  const safeCustomers = Array.isArray(customers) ? customers : [];

  const filtered = safeCustomers.filter((c) => {
    const searchTerm = (search || "").toLowerCase();
    const first = (c.first_name || "").toLowerCase();
    const last = (c.last_name || "").toLowerCase();
    const phone = (c.phone_number || c.phone || "").toLowerCase();
    
    const cities = Array.isArray(c.addresses)
      ? c.addresses.map((a) => (a.city || "").toLowerCase()).join(" ")
      : "";
    return (
      first.includes(searchTerm) ||
      last.includes(searchTerm) ||
      phone.includes(searchTerm) ||
      cities.includes(searchTerm)
    );
  });

  return (
    <div className="page-container">
      <h1>Customers</h1>

      <div className="input">
        <input
          type="text"
          className="search-input"
          placeholder="Search by name, phone or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Link to="/customers/new" className="btn">+ Add</Link>
      </div>

      {loading && <p>Loading customers…</p>}
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

      {!loading && !error && filtered.length === 0 && (
        <p>No customers found{safeCustomers.length ? " (try a different search)" : ""}.</p>
      )}

      {!loading && !error && filtered.length > 0 && (
        <ul className="list">
          {filtered.map((c) => (
            <li key={c.id} className="list-item">
              <div>
                <Link to={`/customers/${c.id}`} className="customer-link">
                  {c.first_name || "(no first name)"} {c.last_name || ""}
                </Link>
                <div className="muted">
                  {c.phone_number || c.phone || "No phone"}
                </div>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                
                <button
                  onClick={() => handleDelete(c.id)}
                  className="delete-btn"
                  title="Delete customer"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


