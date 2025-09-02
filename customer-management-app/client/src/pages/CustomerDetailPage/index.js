import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import AddressList from "../../components/AddressList";
import AddressForm from "../../components/AddressForm";
import "./index.css";

function CustomerDetailPage() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [reload,setreload] = useState(0)

  useEffect(() => {
    axios.get(`http://localhost:5000/api/customers/${id}`)
      .then((res) => setCustomer(res.data))
      .catch((err) => console.error(err));
  }, [id,reload]);

  const handleAddAddress = (address) => {
    axios.post(`http://localhost:5000/api/customers/${id}/addresses`, address)
      .then((res) => setCustomer(res.data))
      .catch((err) => console.error(err));
      setreload(prev=>(prev+1))

  };

  if (!customer) return <p>Loading...</p>;

  return (
    <div className="detail-container">
      <h1>{customer.first_name} {customer.last_name}</h1>
      <h2>phone:{customer.phone_number}</h2>
      <h3>Addresses</h3>
      <AddressList addresses={customer.addresses || []} />
      <AddressForm onSubmit={handleAddAddress} />

      <Link to={`/customers/${id}/edit`} className="btn-edit">✏️ Edit Customer</Link>
    </div>
  );
}

export default CustomerDetailPage;



