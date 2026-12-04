const express = require('express');
const fs = require('fs');
const path = require('path');
const compression = require('compression');
const cors = require('cors');
const morgan = require('morgan');

const api = require('./routes/api');

const staticRoot = path.join(
  __dirname,
  '../public/browser',
);
const indexHtml = path.join(staticRoot, 'index.csr.html');

const app = express();

app.use(compression());
app.use(
  cors({
    origin: 'http://localhost:4200',
  }),
);
app.use(morgan('combined'));
app.use(express.json());

app.use('/api', api);

app.use((req, res, next) => {
  const accept = req.accepts('html', 'json', 'xml');
  if (accept !== 'html') {
    return next();
  }
  const ext = path.extname(req.path);
  if (ext !== '') {
    return next();
  }

  res.type('html');
  fs.createReadStream(indexHtml).pipe(res);
});

app.use(express.static(staticRoot));

module.exports = app;
