import React, { useEffect, useState } from 'react';
import AddressForm from './AddressForm';

function AddressList({ customerId }) {
  const [addresses, setAddresses] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchAddresses = async () => {
    const res = await fetch(`http://localhost:8000/api/customers/${customerId}/addresses`);
    const data = await res.json();
    setAddresses(data);
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const deleteAddress = async (id) => {
    if (window.confirm('Delete this address?')) {
      await fetch(`http://localhost:8000/api/addresses/${id}`, { method: 'DELETE' });
      fetchAddresses();
    }
  };

  return (
    <div className='p-2'>
      <AddressForm customerId={customerId} refresh={fetchAddresses} editing={editing} setEditing={setEditing} />
      <br />
      <ul style={{border: '1px solid black'}} className='p-2'>
        {addresses.map(addr => (
          <li style={{border: '1px solid black'}} key={addr.id} className='d-flex justify-content-between'>
            {addr.address_details}, {addr.city}, {addr.state} - {addr.pin_code}
            <button className='btn btn-outline-warning' onClick={() => setEditing(addr)}>Edit</button>
            <button className='btn btn-outline-warning' onClick={() => deleteAddress(addr.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AddressList;
