import React from 'react';

function CustomerForm({ customer, handleChange, handleSubmit }) {
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="first_name"
        placeholder="First Name"
        value={customer.first_name}
        onChange={handleChange}
        required
      />
      <input
        name="last_name"
        placeholder="Last Name"
        value={customer.last_name}
        onChange={handleChange}
        required
      />
      <input
        name="phone_number"
        placeholder="Phone Number"
        value={customer.phone_number}
        onChange={handleChange}
        required
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default CustomerForm;
