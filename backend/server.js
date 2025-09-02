const express = require('express')
const { open } = require('sqlite')
const path = require('path')
const sqlite3 = require('sqlite3')
const app = express()
const cors = require('cors')
app.use(cors())
app.use(express.json())

const dbPath = path.join(__dirname, "customerManagement.db")
let db = null;

const initializeDbAndServer = async () => {
    try {
        db = await open({ filename: dbPath, driver: sqlite3.Database })
        app.listen(8000, () => {
            console.log(`server is coonncted successfully`)
        })
    } catch (e) {
        console.log(`Error while connecting the server is ${e}`)
    }
}
initializeDbAndServer()

app.post('/api/customers', async (req, res) => {
    try {
        const { first_name, last_name, phone_number } = req.body
        const postCustomerData = `
      INSERT INTO customers (first_name, last_name, phone_number)
      VALUES (
        ?, ?, ?
      );
    `
        await db.run(postCustomerData, [first_name, last_name, phone_number])
        res.status(201).json('Customer created successfully');
    } catch (e) {
        console.log(`Error while adding customer address: ${e}`)
        res.status(500).json({ error: 'Internal Server Error' })
    }
})



app.get('/api/customers', async (req, res) => {
  try {
    const { search_q = "" } = req.query;
    const getCustomersDetails = `
      SELECT * FROM customers
      WHERE first_name LIKE ? OR last_name LIKE ?
    `;
    const searchPattern = `%${search_q}%`;
    const customerData = await db.all(getCustomersDetails, [searchPattern, searchPattern]);
    res.status(200).send(customerData);
  } catch (e) {
    console.log(`Error while getting customers data: ${e}`);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


app.get('/api/customers/:id', async (req, res) => {
    try {
        const { id } = req.params
        const getCustomerData = `SELECT * FROM customers WHERE id = ?`
        const customerData = await db.get(getCustomerData, [id])
        res.status(200).send(customerData)
    } catch (e) {
        console.log(`Error while getting customers data is ${e}`)
        res.status(500).json({ error: 'Internal Server Error' })
    }
})

app.put('/api/customers/:id', async (req, res) => {
    try {
        const { id } = req.params
        const { first_name, last_name, phone_number } = req.body
        const updateCustomerData = `
    UPDATE customers
    SET first_name = ?, last_name = ?, phone_number = ?
    WHERE id = ?;
    `
        await db.run(updateCustomerData, [first_name, last_name, phone_number, id])
        res.status(200).json('Customer details updated successfully')
    } catch (e) {
        console.log(`Error while updating customer details is ${e}`)
        res.status(500).json({ error: 'Internal Server Error' })
    }
})

app.delete('/api/customers/:id', async (req, res) => {
    try {
        const { id } = req.params
        const deleteCustomer = `DELETE FROM customers WHERE id = ?`
        await db.run(deleteCustomer, [id])
        res.status(200).send('Customer details removed successfully')
    }
    catch (e) {
        console.log(`Error while deleting customer details is ${e}`)
        res.status(500).json({ error: 'Internal Server Error' })
    }
})

app.post('/api/customers/:id/addresses', async (req, res) => {
    try {
        const { id } = req.params
        const { address_details, city, state, pin_code } = req.body

        const postCustomerAddress = `
            INSERT INTO addresses (customer_id, address_details, city, state, pin_code)
            VALUES (?, ?, ?, ?, ?)
        `;

        await db.run(postCustomerAddress, [id, address_details, city, state, pin_code])

        res.status(201).json('Address added successfully')
    } catch (e) {
        console.log(`Error while adding customer address: ${e}`)
        res.status(500).json({ error: 'Internal Server Error' })
    }
});

app.get('/api/customers/:id/addresses', async (req, res) => {
    try {
        const { id } = req.params;
        const getCustomerAddress = `
            SELECT * FROM addresses WHERE customer_id = ?;
        `

        const customerAddrerss = await db.all(getCustomerAddress, [id]);

        res.status(200).json(customerAddrerss);
    } catch (e) {
        console.log(`Error while adding customer address: ${e}`)
        res.status(500).json({ error: 'Internal Server Error' })
    }
})

app.put('/api/addresses/:addressId', async (req, res) => {
    try {
        const { addressId } = req.params
        const { address_details, city, state, pin_code } = req.body

        const updateCustomerAddress = `
            UPDATE addresses
            SET address_details = ?, city = ?, state = ?, pin_code = ?
            WHERE id = ?;
        `

        await db.run(updateCustomerAddress, [address_details, city, state, pin_code, addressId])

        res.status(200).json('Address updated successfully')
    } catch (e) {
        console.log(`Error while updating address details: ${e}`)
        res.status(500).json({ error: "Internal server error" })
    }
});

app.delete('/api/addresses/:addressId', async (req, res) => {
    try {
        const { addressId } = req.params

        const deleteCustomerAddress = `
            DELETE FROM addresses
            WHERE id = ?
        `

        const result = await db.run(deleteCustomerAddress, [addressId])

        if (result.changes === 0) {
            return res.status(404).json({ message: 'Address not found' })
        }

        res.status(200).json('Address deleted successfully')
    } catch (e) {
        console.log(`Error while deleting address: ${e}`)
        res.status(500).json({ error: "Internal server error" })
    }
});
