import app from './app.js';

const port = Number(process.env.PORT || 4000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid port number');
}

app.listen(port, () => {
  console.log(`Somah contact email API listening on port ${port}`);
});
