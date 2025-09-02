// server.js
// server.js
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./customers.db", (err) => {
  if (err) console.error(err.message);
  else console.log("Connected to SQLite DB");
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      phone TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS addresses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER,
      street TEXT,
      city TEXT,
      state TEXT,
      pincode TEXT,
      FOREIGN KEY(customer_id) REFERENCES customers(id) ON DELETE CASCADE
    )
  `);
});

// Create a customer 
app.post("/api/customers", (req, res) => {
  const { first_name, last_name, phone } = req.body;
  if (!first_name || !last_name || !phone) {
    return res.status(400).json({ error: "Missing fields" });
  }

  db.run(
    `INSERT INTO customers (first_name, last_name, phone) VALUES (?, ?, ?)`,
    [first_name, last_name, phone],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, first_name, last_name, phone });
    }
  );
});

// Get all customers
useEffect(() => {
  const fetchCustomers = async () => {
    try {
      const response = await fetch("/api/customers");
      const data = await response.json();

      if (data && Array.isArray(data.data)) {
        setCustomers(data.data);
      } else if (Array.isArray(data)) {
        setCustomers(data);
      } else {
        setCustomers([]);
      }
    } catch (error) {
      console.error("Error fetching customers:", error);
      setCustomers([]);
    }
  };

  fetchCustomers();
}, []);


// Get customer + their addresses
app.get("/api/customers/:id", (req, res) => {
  const { id } = req.params;

  db.get(`SELECT * FROM customers WHERE id = ?`, [id], (err, customer) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!customer) return res.status(404).json({ error: "Customer not found" });

    db.all(`SELECT * FROM addresses WHERE customer_id = ?`, [id], (err, addresses) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ ...customer, addresses });
    });
  });
});

// Update customer info
app.put("/api/customers/:id", (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, phone } = req.body;

  db.run(
    `UPDATE customers SET first_name = ?, last_name = ?, phone = ? WHERE id = ?`,
    [first_name, last_name, phone, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Customer updated" });
    }
  );
});

// Delete customer
app.delete("/api/customers/:id", (req, res) => {
  const { id } = req.params;
  db.run(`DELETE FROM customers WHERE id = ?`, [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Customer deleted" });
  });
});



// Add address for a customer
app.post("/api/customers/:id/addresses", (req, res) => {
  const { id } = req.params;
  const { street, city, state, pincode } = req.body;

  if (!street || !city || !state || !pincode) {
    return res.status(400).json({ error: "Missing address fields" });
  }

  db.run(
    `INSERT INTO addresses (customer_id, street, city, state, pincode) VALUES (?, ?, ?, ?, ?)`,
    [id, street, city, state, pincode],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: this.lastID,
        customer_id: id,
        street,
        city,
        state,
        pincode,
      });
    }
  );
});

// Update an address
app.put("/api/customers/:id/addresses/:addressId", (req, res) => {
  const { addressId } = req.params;
  const { street, city, state, pincode } = req.body;

  db.run(
    `UPDATE addresses SET street = ?, city = ?, state = ?, pincode = ? WHERE id = ?`,
    [street, city, state, pincode, addressId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Address updated" });
    }
  );
});

// Delete an address
app.delete("/api/customers/:id/addresses/:addressId", (req, res) => {
  const { addressId } = req.params;
  db.run(`DELETE FROM addresses WHERE id = ?`, [addressId], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Address deleted" });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

