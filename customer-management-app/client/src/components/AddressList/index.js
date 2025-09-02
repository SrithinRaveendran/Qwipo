function AddressList({ addresses }) {
  if (!addresses || addresses.length === 0) {
    return <p>No addresses found.</p>;
  }

  return (
    <ul>
      {addresses.map((a) => (
        <li key={a.id}>
          {a.address_details}, {a.city}, {a.state}, {a.pin_code}
        </li>
      ))}
    </ul>
  );
}

export default AddressList;
