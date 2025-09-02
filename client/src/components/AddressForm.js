import React, { useEffect, useState } from 'react';

function AddressForm({ customerId, refresh, editing, setEditing }) {
  const [address, setAddress] = useState({ address_details: '', city: '', state: '', pin_code: '' });

  useEffect(() => {
    if (editing) setAddress(editing);
  }, [editing]);

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editing ? 'PUT' : 'POST';
    const url = editing 
      ? `http://localhost:8000/api/addresses/${editing.id}` 
      : `http://localhost:8000/api/customers/${customerId}/addresses`;

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(address)
    });

    setAddress({ address_details: '', city: '', state: '', pin_code: '' });
    setEditing(null);
    refresh();
  };

  return (
    <form style={{border: '1px solid black'}} onSubmit={handleSubmit}>
      <input name="address_details" placeholder="Address" value={address.address_details} onChange={handleChange} required />
      <br />
      <input name="city" placeholder="City" value={address.city} onChange={handleChange} required />
      <br />
      <input name="state" placeholder="State" value={address.state} onChange={handleChange} required />
      <br />
      <input name="pin_code" placeholder="PIN" value={address.pin_code} onChange={handleChange} required />
      <br />
      <button className='btn btn-outline-primary' type="submit">{editing ? 'Update' : 'Add'} Address</button>
    </form>
  );
}

export default AddressForm;
