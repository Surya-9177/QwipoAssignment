import React from 'react';
import { Link } from 'react-router-dom';

function CustomerList({ customers }) {
  if (!customers || customers.length === 0) return <p>No customers found.</p>;

  return (
    <ul>
      {customers.map(customer => (
        <li key={customer.id}>
          <Link to={`/customers/${customer.id}`}>
            {customer.first_name} {customer.last_name} ({customer.phone_number})
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default CustomerList;
