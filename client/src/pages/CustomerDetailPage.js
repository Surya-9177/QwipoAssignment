import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import AddressList from '../components/AddressList';

function CustomerDetailPage() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const navigate = useNavigate();

  const fetchCustomer = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/customers/${id}`);
      const data = await response.json();
      setCustomer(data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteCustomer = async () => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      await fetch(`http://localhost:8000/api/customers/${id}`, { method: 'DELETE' });
      navigate('/');
    }
  };

  useEffect(() => {
    fetchCustomer();
  }, []);

  if (!customer) return <div>Loading...</div>;

  return (
    <div>
      <h2 style={{fontFamily: 'Roboto'}}>{customer.first_name} {customer.last_name}</h2>
      <p>Phone: {customer.phone_number}</p>
      <div style={{width: '20vw'}} className='d-flex justify-content-between'>
        <Link to={`/customers/${id}/edit`}><button className='btn btn-warning'>Edit</button></Link>
        <button className='btn btn-outline-warning' onClick={deleteCustomer}>Delete</button>
      </div>
      <h3>Addresses</h3>
      <AddressList customerId={id} />
    </div>
  );
}

export default CustomerDetailPage;
