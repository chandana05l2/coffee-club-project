import React, { useState } from 'react';
import { Box, Button, TextField, FormControl, InputLabel, Select, MenuItem, Typography } from '@mui/material';
import Layout from "../components/Layout/Layout";
import '../styles/OrderPage.css';

const OrderPage = () => {
  const [formData, setFormData] = useState({
    Name: '',
    email: '',
    phoneNumber: '',
    TypeofCoffee: '',
    Size: '', 
    quantity:'',
    paymentMethod:'',
    deliveryMethod:'',
    queue: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form Submitted: ' + JSON.stringify(formData));
  };

  return (
    <Layout>

      <Box className="order-page">
        <Box className="order-form">
          <Typography variant="h4" gutterBottom align="center">
            Place Your Order
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              label="Name"
              name="Name"
              value={formData.Name}
              onChange={handleChange}
              fullWidth
              required
              sx={{ mb: 2 }}
            />

            <TextField
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              fullWidth
              required
              sx={{ mb: 2 }}
            />

            <TextField
              label="Phone Number"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              type="phoneNumber"
              fullWidth
              required
              sx={{ mb: 2 }}
            />

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Type of Coffee</InputLabel>
              <Select
                label="Type of Coffee"
                name="TypeofCoffee"
                value={formData.TypeofCoffee}
                onChange={handleChange}
                required
              >
                <MenuItem value="Americano">Americano</MenuItem>
                <MenuItem value="Latte">Latte</MenuItem>
                <MenuItem value="BlackCoffee">Black Coffee</MenuItem>
                <MenuItem value="Cappuccino">Cappuccino</MenuItem>
                <MenuItem value="ColdCoffee">Cold Coffee</MenuItem>
                <MenuItem value="HotCoffee">Hot Coffee</MenuItem>
                <MenuItem value="Piccolo">Piccolo</MenuItem>
                <MenuItem value="FlatWhite">Flat White</MenuItem>
                <MenuItem value="RedEye">Red Eye</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Size</InputLabel>
              <Select
                label="Size"
                name="Size"
                value={formData.Size}
                onChange={handleChange}
                required
              >
                <MenuItem value="Small">Small</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="Large">Large</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Quantity"
              name="quantity"
              type="number"
              value={formData.quantity}
              onChange={handleChange}
              fullWidth
              required
              sx={{ mb: 2 }}
            />

<FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Delivery Method</InputLabel>
              <Select
                label="Delivery Method"
                name="deliveryMethod"
                value={formData.deliveryMethod}
                onChange={handleChange}
                required
              >
                <MenuItem value="DineIn">Dine-In</MenuItem>
                <MenuItem value="Takeaway">Takeaway</MenuItem>
                <MenuItem value="Delivery">Delivery</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Payment Method</InputLabel>
              <Select
                label="Payment Method"
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                required
              >
                <MenuItem value="Cash">Cash</MenuItem>
                <MenuItem value="CreditCard">Credit Card</MenuItem>
                <MenuItem value="PayPal">PayPal</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Queue & Additional Specifications"
              name="queue"
              value={formData.queue}
              onChange={handleChange}
              fullWidth
              required
              sx={{ mb: 5 }}
            />
            <Button variant="contained" color="primary" type="submit" fullWidth>
              Submit Order
            </Button>
          </form>
        </Box>
      </Box>
    </Layout>
  );
};

export default OrderPage;
