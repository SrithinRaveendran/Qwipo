import { BrowserRouter as Router, Routes, Route, Link ,Navigate} from "react-router-dom";

import CustomerListPage from "./pages/CustomerListPage";  
import CustomerFormPage from "./pages/customerFormPage";
import CustomerDetailPage from "./pages/CustomerDetailPage";
import './App.css'


function App() {
  return (
    <Router>
      <nav className="navbar">
        <ul>
          <li><Link to="/customers">Customer List</Link></li>
          <li><Link to="/customers/new">Add Customer</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/customers" replace />} />
        <Route path="/customers" element={<CustomerListPage />} />
        <Route path="/customers/new" element={<CustomerFormPage />} />
        <Route path="/customers/:id" element={<CustomerDetailPage />} />
        <Route path="/customers/:id/edit" element={<CustomerFormPage />} />
      </Routes>
    </Router>
  );
}

export default App;
