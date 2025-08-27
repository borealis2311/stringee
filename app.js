import express from 'express';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

// Endpoint nhận call answer
app.post('/webhook/answer', (req, res) => {
  console.log('Answer webhook:', req.body);
  // Xử lý nếu cần
  res.sendStatus(200);
});

// Endpoint nhận event (ringing, answer, end)
app.post('/webhook/event', (req, res) => {
  console.log('Event webhook:', req.body);
  res.sendStatus(200);
});

// Endpoint nhận thông tin file ghi âm sau khi end
app.post('/webhook/recording', (req, res) => {
  console.log('Recording webhook:', req.body);
  // req.body.recordings = [{callId, url, ...}, …]
  res.sendStatus(200);
});

// Health check
app.get('/', (req, res) => res.send('OK'));

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
