import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function CustomerFormPage() {
  const { id } = useParams();
  const [customer, setCustomer] = useState({ first_name: '', last_name: '', phone_number: '' });
  const navigate = useNavigate();

  const fetchCustomer = async () => {
    const res = await fetch(`http://localhost:8000/api/customers/${id}`);
    const data = await res.json();
    setCustomer(data);
  };

  useEffect(() => {
    if (id) fetchCustomer();
  }, [id]);

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = id ? 'PUT' : 'POST';
      const url = id 
        ? `http://localhost:8000/api/customers/${id}` 
        : 'http://localhost:8000/api/customers';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customer)
      });
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{height: '100vh'}} className='d-flex flex-column justify-content-center align-items-center'>
      <h1 className='text-start'>{id ? 'Edit Customer' : 'Add Customer'}</h1>
      <form style={{border: '1px solid black'}} onSubmit={handleSubmit}>
        <input 
          name="first_name" 
          placeholder="First Name" 
          value={customer.first_name} 
          onChange={handleChange} 
          required
        />
        <br />
        <input 
          name="last_name" 
          placeholder="Last Name" 
          value={customer.last_name} 
          onChange={handleChange} 
          required
        />
        <br />
        <input 
          name="phone_number" 
          placeholder="Phone Number" 
          value={customer.phone_number} 
          onChange={handleChange} 
          required
        />
        <br />
        <button type="submit">{id ? 'Update' : 'Add'}</button>
      </form>
    </div>
  );
}

export default CustomerFormPage;
