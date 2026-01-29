const express = require('express');
const app = express();

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Namaste This microservice is hosted by Vikash Malakar — Still alive and responding' });
});

app.listen(3000, () => {
  console.log('API running on port 3000');
});
