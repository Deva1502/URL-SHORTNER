const express = require('express');
const UrlRoute = require('./routes/url');
const { connect } = require('mongoose');
const app = express();
const port = 3000;

app.use(express.json());

connect(
  `mongodb+srv://devanshm929:YI1r0C2m4aCdqNt5@cluster0.mc5ooaj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
)
  .then(() => {
    console.log("Connected to DB");
  })
  .catch(err => {
    console.error("DB connection error:", err);
  });

app.use('/url', UrlRoute);

app.listen(port, () => {
  console.log(`URL Shortener app running on port ${port}`);
});
