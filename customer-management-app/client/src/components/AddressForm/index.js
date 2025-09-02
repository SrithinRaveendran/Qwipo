import React, { useState } from "react";
import "./index.css";

function AddressForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    address_details: "",
    city: "",
    state: "",
    pin_code: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ address_details: "", city: "", state: "", pin_code: "" });
  };

  return (
    <form className="address-form" onSubmit={handleSubmit}>
      <h2>Add Address</h2>
      <input
        name="address_details"
        placeholder="Address Details"
        value={formData.address_details}
        onChange={handleChange}
        required
      />
      <input
        name="city"
        placeholder="City"
        value={formData.city}
        onChange={handleChange}
        required
      />
      <input
        name="state"
        placeholder="State"
        value={formData.state}
        onChange={handleChange}
        required
      />
      <input
        name="pin_code"
        placeholder="Pin Code"
        value={formData.pin_code}
        onChange={handleChange}
        required
      />
      <button type="submit">Save</button>
    </form>
  );
}

export default AddressForm;

