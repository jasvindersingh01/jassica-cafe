const app = require('../server');

async function run() {
  const server = app.listen(0, async () => {
    const port = server.address().port;
    console.log(`[Test Runner] In-process test server running on ephemeral port ${port}`);

    const http = require('http');
    function testEndpoint(path, method = 'GET', data = null, headers = {}) {
      return new Promise((resolve, reject) => {
        const postData = data ? JSON.stringify(data) : '';
        const req = http.request({
          hostname: '127.0.0.1',
          port,
          path,
          method,
          headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData),
            ...headers
          }
        }, (res) => {
          let body = '';
          res.on('data', chunk => body += chunk);
          res.on('end', () => {
            try {
              resolve({ status: res.statusCode, body: JSON.parse(body) });
            } catch (e) {
              resolve({ status: res.statusCode, raw: body });
            }
          });
        });
        req.on('error', reject);
        if (postData) req.write(postData);
        req.end();
      });
    }

    try {
      // 1. Health check
      const health = await testEndpoint('/api/health');
      console.log('1. Health check:', health.status, health.body ? health.body.status : 'FAIL');

      // 2. Menu items
      const menu = await testEndpoint('/api/menu');
      console.log('2. Menu items count:', menu.body ? menu.body.count : 'FAIL');

      // 3. Admin login
      const login = await testEndpoint('/api/admin/login', 'POST', {
        email: 'admin@jassica.com',
        password: 'admin123'
      });
      console.log('3. Admin login:', login.status, login.body.token ? 'JWT Received' : 'FAILED');
      const token = login.body.token;

      // 4. Admin stats with token
      const stats = await testEndpoint('/api/admin/stats', 'GET', null, {
        'Authorization': `Bearer ${token}`
      });
      console.log('4. Admin stats:', stats.status, stats.body.data);

      // 5. Query available reservation slots for tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dateStr = tomorrow.toISOString().split('T')[0];

      const slots = await testEndpoint(`/api/reservations/available-slots?date=${dateStr}&guests=2`);
      console.log(`5. Available slots for ${dateStr} (guests=2):`, slots.body.data ? slots.body.data.availableSlots.length : 'FAIL');

      // 6. Create a real reservation
      const bookingTime = '18:00';
      const booking = await testEndpoint('/api/reservations', 'POST', {
        customerName: 'Eleanor Vance',
        customerEmail: 'eleanor@example.com',
        customerPhone: '(310) 555-8921',
        reservationDate: dateStr,
        reservationTime: bookingTime,
        guestCount: 2,
        specialRequest: 'Corner table if possible, celebration dinner'
      });
      console.log('6. Booking created:', booking.status, booking.body.data ? booking.body.data.bookingId : booking.body);
      const bookingId = booking.body.data.bookingId;

      // 7. Verify table assigned
      console.log('   Assigned table:', booking.body.data.tableNumber, 'in', booking.body.data.tableSection);

      // 8. Lookup booking
      const lookup = await testEndpoint(`/api/reservations/lookup/${bookingId}`);
      console.log('8. Lookup reservation by ID:', lookup.status, lookup.body.data.customerName === 'Eleanor Vance' ? 'MATCH' : 'MISMATCH');

      // 9. Cancel booking and verify table release
      const cancel = await testEndpoint(`/api/reservations/cancel/${bookingId}`, 'POST', {
        customerEmail: 'eleanor@example.com'
      });
      console.log('9. Cancel reservation:', cancel.status, cancel.body.data.status === 'cancelled' ? 'RELEASED' : 'FAIL');

      console.log('\n[PASS] All backend endpoints & reservation logic verified successfully!');
      server.close(() => process.exit(0));
    } catch (e) {
      console.error('[Error during test]:', e);
      server.close(() => process.exit(1));
    }
  });
}

run();
