const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

// HTML फाइल को ब्राउज़र पर दिखाने के लिए
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// जब कोई यूजर कनेक्ट होता है
io.on('connection', (socket) => {
  console.log('Ek user connect hua hai');

  // जब कोई मैसेज भेजेगा
  socket.on('chat message', (msg) => {
    // सर्वर यह मैसेज सभी कनेक्टेड यूजर्स को भेज देगा
    io.emit('chat message', msg);
  });

  // जब कोई यूजर डिस्कनेक्ट होता है
  socket.on('disconnect', () => {
    console.log('User disconnect ho gaya');
  });
});

// सर्वर पोर्ट सेट करना (होस्टिंग के लिए यह लाइन बहुत ज़रूरी है)
const PORT = process.env.PORT || 3000;

http.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});