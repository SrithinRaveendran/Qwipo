import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import CustomerForm from "../../components/CustomerForm";
import "./index.css";

function CustomerFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/api/customers/${id}`)
        .then((res) => setCustomer(res.data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleSubmit = (data) => {
    if (id) {
      // Update customer
      axios.put(`http://localhost:5000/api/customers/${id}`, data)
        .then(() => navigate(`/customers/${id}`))
        .catch((err) => console.error(err));
    } else {
      // Create new customer
      axios.post("http://localhost:5000/api/customers", data)
        .then((res) => navigate(`/customers/${res.data.id}`))
        .catch((err) => console.error(err));
    }
  };

  return (
    <div className="form-page">
      <h1>{id ? "Edit Customer" : "Add Customer"}</h1>
      <CustomerForm onSubmit={handleSubmit} initialData={customer || {}} />
    </div>
  );
}

export default CustomerFormPage;

