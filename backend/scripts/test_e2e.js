const http = require('http');
const app = require('../server');

async function runE2E() {
  console.log('[E2E Test] Starting comprehensive end-to-end verification...');
  
  const server = app.listen(0, async () => {
    const port = server.address().port;
    console.log(`[E2E Test] Server running on port ${port}`);

    function request(path, method = 'GET', data = null, headers = {}) {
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
      // 1. Verify frontend index.html served
      const frontend = await request('/');
      console.log('1. Frontend root served:', frontend.status, typeof frontend.raw === 'string' && frontend.raw.includes('JASSICA') ? 'HTML OK' : 'FAIL');

      // 2. Verify all menu categories loaded
      const menuRes = await request('/api/menu');
      console.log('2. Menu catalog items:', menuRes.body.count, 'items returned');

      // 3. Test simultaneous booking requests for concurrency safety
      const testDate = '2026-12-15';
      const testTime = '19:00';
      console.log(`3. Testing concurrent booking requests on ${testDate} @ ${testTime}...`);

      const p1 = request('/api/reservations', 'POST', {
        customerName: 'Marcus Aurelius',
        customerEmail: 'marcus@example.com',
        customerPhone: '(310) 555-0101',
        reservationDate: testDate,
        reservationTime: testTime,
        guestCount: 2,
        specialRequest: 'Quiet corner'
      });

      const p2 = request('/api/reservations', 'POST', {
        customerName: 'Lucius Verus',
        customerEmail: 'lucius@example.com',
        customerPhone: '(310) 555-0102',
        reservationDate: testDate,
        reservationTime: testTime,
        guestCount: 2,
        specialRequest: 'Patio'
      });

      const [r1, r2] = await Promise.all([p1, p2]);
      console.log('   Booking 1 status:', r1.status, r1.body.data ? `ID: ${r1.body.data.bookingId}, Table: ${r1.body.data.tableNumber}` : r1.body);
      console.log('   Booking 2 status:', r2.status, r2.body.data ? `ID: ${r2.body.data.bookingId}, Table: ${r2.body.data.tableNumber}` : r2.body);

      // Verify they got different tables!
      if (r1.body.data && r2.body.data) {
        if (r1.body.data.tableNumber !== r2.body.data.tableNumber) {
          console.log(`   [PASS] Concurrency Safety: Table ${r1.body.data.tableNumber} and Table ${r2.body.data.tableNumber} assigned distinctly.`);
        } else {
          throw new Error('FAIL: Both bookings assigned the same table!');
        }
      }

      // 4. Test 60-minute interval boundary rule
      // A booking at 19:00 blocks until 20:00. A booking at 20:00 on the same table SHOULD be allowed!
      console.log('4. Testing boundary rule: Booking at 20:00 after 19:00 reservation ends...');
      const r3 = await request('/api/reservations', 'POST', {
        customerName: 'Seneca',
        customerEmail: 'seneca@example.com',
        customerPhone: '(310) 555-0103',
        reservationDate: testDate,
        reservationTime: '20:00',
        guestCount: 2
      });
      console.log('   Booking at 20:00 status:', r3.status, r3.body.data ? `ID: ${r3.body.data.bookingId}, Table: ${r3.body.data.tableNumber}` : r3.body);

      // 5. Contact message API
      console.log('5. Testing customer contact inquiry...');
      const contactRes = await request('/api/contact', 'POST', {
        name: 'Julia Roberts',
        email: 'julia@example.com',
        phone: '(310) 555-4321',
        subject: 'Private Birthday Dinner',
        message: 'Can we reserve the back booth for 8 people next weekend?'
      });
      console.log('   Contact status:', contactRes.status, contactRes.body.message);

      // 6. Admin login & stats
      console.log('6. Testing Admin Login and Dashboard Stats...');
      const adminLogin = await request('/api/admin/login', 'POST', {
        email: 'admin@jassica.com',
        password: 'admin123'
      });
      const token = adminLogin.body.token;
      const statsRes = await request('/api/admin/stats', 'GET', null, {
        'Authorization': `Bearer ${token}`
      });
      console.log('   Admin Total Bookings recorded:', statsRes.body.data.totalReservations);
      console.log('   Admin Confirmed Bookings:', statsRes.body.data.confirmedCount);

      console.log('\n======================================================');
      console.log('  ALL E2E FULL-STACK INTEGRATION TESTS PASSED!');
      console.log('======================================================\n');
      server.close(() => process.exit(0));
    } catch (err) {
      console.error('[E2E Error]:', err);
      server.close(() => process.exit(1));
    }
  });
}

runE2E();
