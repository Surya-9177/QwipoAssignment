import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function CustomerListPage() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');

  const fetchCustomers = async () => {
    try {
      let url = 'http://localhost:8000/api/customers';
      if (search) url += `?search_q=${search}`;
      const response = await fetch(url);
      const data = await response.json();
      setCustomers(data);
    } catch (err) {
      console.error('Error fetching customers:', err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [search]);

  return (
    <div>
      <h1 className='text-center text-uppercase text-primary text-decoration-underline'>Customers List</h1>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <br />
      <Link to="/customers/new"><button className='btn btn-primary'>Add Customer</button></Link>
      <br />
      <br />
      <ul style={{border: '1px solid black', padding: '20px'}}>
        {customers.map(c => (
          <li key={c.id} style={{border: '1px solid black'}} className='d-flex align-items-center justify-content-between'>
            {c.first_name} {c.last_name} ({c.phone_number})
            <Link to={`/customers/${c.id}`}>
              <button className='btn btn-outline-primary m-3'>Checkout Customer Details</button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CustomerListPage;
