import { Link } from "react-router-dom";

function CustomerList({ customers }) {
  return (
    <ul>
      {customers.map((c) => (
        <li key={c.id}>
          <Link to={`/customers/${c.id}`}>
            {c.first_name} {c.last_name} ({c.phone_number})
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default CustomerList;
