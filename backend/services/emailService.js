const nodemailer = require('nodemailer');

let transporter = null;
let testAccount = null;

const initEmailTransporter = async () => {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  // If valid production credentials provided
  if (host && user && pass && pass !== 'app_password_placeholder') {
    transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user, pass }
    });
    console.log(`[Email] SMTP Transporter configured for: ${user}`);
    return transporter;
  }

  // Create ethereal test account for local testing / mock sending
  try {
    testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
    console.log(`[Email] Test SMTP initialized (Ethereal: ${testAccount.user})`);
    return transporter;
  } catch (err) {
    console.warn(`[Email] Failed to create test SMTP account, falling back to simulated logger: ${err.message}`);
    transporter = {
      sendMail: async (options) => {
        console.log(`\n================ SIMULATED EMAIL ================`);
        console.log(`TO: ${options.to}`);
        console.log(`SUBJECT: ${options.subject}`);
        console.log(`FROM: ${options.from}`);
        console.log(`TEXT PREVIEW: ${options.text ? options.text.slice(0, 150) : ''}`);
        console.log(`=================================================\n`);
        return { messageId: 'simulated-' + Date.now() };
      }
    };
    return transporter;
  }
};

/**
 * Generate Customer Reservation HTML Email
 */
const getCustomerEmailTemplate = ({ customerName, reservationDate, reservationTime, guestCount, bookingId, tableNumber, specialRequest }) => {
  const primaryColor = '#F8BB71';
  const bgColor = '#17130E';
  const surfaceHigh = '#241F19';
  const textColor = '#ECE1D8';
  const secondaryColor = '#E2C19D';

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Your Table is Reserved at Jassica</title>
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f7f4ee; margin: 0; padding: 24px; color: #2D241E; }
    .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2d7cb; border-radius: 4px; overflow: hidden; }
    .header { background-color: #17130E; padding: 36px 32px; text-align: center; }
    .brand { font-size: 28px; font-weight: 700; color: #F8BB71; letter-spacing: 3px; text-transform: uppercase; margin: 0; }
    .subbrand { color: #E2C19D; font-size: 13px; letter-spacing: 1px; margin-top: 6px; text-transform: uppercase; }
    .content { padding: 36px 32px; }
    .greeting { font-size: 20px; font-weight: 600; color: #17130E; margin-bottom: 16px; }
    .message { font-size: 15px; line-height: 1.6; color: #504539; margin-bottom: 24px; }
    .details-card { background-color: #FAF7F2; border-left: 4px solid #F8BB71; padding: 20px 24px; margin-bottom: 28px; border-radius: 2px; }
    .detail-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee5dc; font-size: 15px; }
    .detail-row:last-child { border-bottom: none; }
    .detail-label { color: #7A6C5D; font-weight: 500; }
    .detail-value { color: #17130E; font-weight: 600; }
    .booking-id-badge { display: inline-block; background-color: #17130E; color: #F8BB71; padding: 6px 12px; font-family: monospace; font-size: 14px; letter-spacing: 1px; font-weight: bold; border-radius: 2px; }
    .footer { background-color: #FAF7F2; border-top: 1px solid #eee5dc; padding: 24px 32px; text-align: center; font-size: 13px; color: #7A6C5D; }
    .cafe-info { margin-bottom: 8px; font-weight: 500; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="brand">JASSICA</h1>
      <div class="subbrand">Artisan Coffee &bull; Spiced Chai &bull; Kitchen</div>
    </div>
    <div class="content">
      <div class="greeting">Hello ${customerName},</div>
      <p class="message">
        Thank you for choosing <strong>Jassica</strong>! We are delighted to confirm your upcoming table reservation. Your table has been reserved for a 60-minute dining experience.
      </p>

      <div class="details-card">
        <table width="100%" cellpadding="6" cellspacing="0" style="font-size: 15px;">
          <tr>
            <td style="color: #7A6C5D;">Booking Reference:</td>
            <td align="right"><span class="booking-id-badge">${bookingId}</span></td>
          </tr>
          <tr>
            <td style="color: #7A6C5D;">Date:</td>
            <td align="right" style="color: #17130E; font-weight: 600;">${reservationDate}</td>
          </tr>
          <tr>
            <td style="color: #7A6C5D;">Time:</td>
            <td align="right" style="color: #17130E; font-weight: 600;">${reservationTime}</td>
          </tr>
          <tr>
            <td style="color: #7A6C5D;">Guests:</td>
            <td align="right" style="color: #17130E; font-weight: 600;">${guestCount} Guest${guestCount > 1 ? 's' : ''}</td>
          </tr>
          <tr>
            <td style="color: #7A6C5D;">Table:</td>
            <td align="right" style="color: #17130E; font-weight: 600;">Table ${tableNumber}</td>
          </tr>
          ${specialRequest ? `
          <tr>
            <td style="color: #7A6C5D; vertical-align: top;">Special Note:</td>
            <td align="right" style="color: #17130E; font-style: italic;">"${specialRequest}"</td>
          </tr>` : ''}
        </table>
      </div>

      <p class="message">
        If you need to change your reservation or have any questions, please reach out to us directly or show this email upon arrival. We hold tables for 15 minutes past your booking time.
      </p>
      
      <p style="margin-top: 32px; font-size: 15px; color: #17130E;">
        We look forward to welcoming you.<br>
        <strong>Warm regards,<br>Team Jassica</strong>
      </p>
    </div>
    <div class="footer">
      <div class="cafe-info">Jassica Cafe &bull; 1428 Ocean Avenue, Santa Monica, CA 90401 &bull; (310) 555-0192</div>
      <div>Open Daily: 7:00 AM &ndash; 11:00 PM</div>
    </div>
  </div>
</body>
</html>
  `;
};

/**
 * Generate Owner Notification HTML Email
 */
const getOwnerEmailTemplate = ({ customerName, customerEmail, customerPhone, reservationDate, reservationTime, guestCount, bookingId, tableNumber, specialRequest }) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Reservation Alert - Jassica</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f4ede4; padding: 20px; color: #333;">
  <div style="max-width: 580px; margin: 0 auto; background: #fff; border: 1px solid #d4c5b3; border-radius: 4px; padding: 24px;">
    <h2 style="color: #472A00; border-bottom: 2px solid #F8BB71; padding-bottom: 10px; margin-top: 0;">
      New Table Reservation Received
    </h2>
    <p>A new confirmed reservation has been booked via the website:</p>
    <table width="100%" cellpadding="8" cellspacing="0" style="background-color: #faf7f2; border: 1px solid #eee; margin: 16px 0;">
      <tr><td><strong>Booking ID:</strong></td><td><code>${bookingId}</code></td></tr>
      <tr><td><strong>Customer Name:</strong></td><td>${customerName}</td></tr>
      <tr><td><strong>Email:</strong></td><td><a href="mailto:${customerEmail}">${customerEmail}</a></td></tr>
      <tr><td><strong>Phone:</strong></td><td><a href="tel:${customerPhone}">${customerPhone}</a></td></tr>
      <tr><td><strong>Date & Time:</strong></td><td><strong>${reservationDate} at ${reservationTime}</strong></td></tr>
      <tr><td><strong>Guest Count:</strong></td><td><strong>${guestCount} people</strong></td></tr>
      <tr><td><strong>Assigned Table:</strong></td><td><strong>Table ${tableNumber}</strong></td></tr>
      ${specialRequest ? `<tr><td><strong>Special Request:</strong></td><td>${specialRequest}</td></tr>` : ''}
    </table>
    <p style="font-size: 12px; color: #777;">This is an automated alert from the Jassica Cafe online reservation system.</p>
  </div>
</body>
</html>
  `;
};

/**
 * Send reservation notification emails
 */
const sendReservationEmails = async (reservation) => {
  if (!transporter) {
    await initEmailTransporter();
  }

  const results = { customer: false, owner: false };
  const fromAddress = process.env.SMTP_FROM || '"Jassica Cafe" <reservations@jassicacafe.com>';
  const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL || 'owner@jassicacafe.com';

  // 1. Send Customer Confirmation Email
  try {
    const customerMailOptions = {
      from: fromAddress,
      to: reservation.customerEmail,
      subject: `Your Table is Reserved at Jassica! [${reservation.bookingId}]`,
      text: `Hello ${reservation.customerName},\n\nThank you for choosing Jassica!\nWe're happy to confirm your table reservation.\n\nDate: ${reservation.reservationDate}\nTime: ${reservation.reservationTime}\nGuests: ${reservation.guestCount}\nTable: ${reservation.tableNumber}\nBooking ID: ${reservation.bookingId}\n\nWe look forward to welcoming you.\n\nWarm regards,\nTeam Jassica`,
      html: getCustomerEmailTemplate(reservation)
    };

    const customerInfo = await transporter.sendMail(customerMailOptions);
    results.customer = true;
    console.log(`[Email] Customer confirmation sent to ${reservation.customerEmail} (ID: ${customerInfo.messageId})`);
    if (nodemailer.getTestMessageUrl && customerInfo) {
      console.log(`[Email] Preview URL: ${nodemailer.getTestMessageUrl(customerInfo)}`);
    }
  } catch (err) {
    console.error(`[Email Error] Failed to send customer email to ${reservation.customerEmail}: ${err.message}`);
  }

  // 2. Send Owner Notification Email
  try {
    const ownerMailOptions = {
      from: fromAddress,
      to: ownerEmail,
      subject: `[New Booking] ${reservation.guestCount} Guests - ${reservation.customerName} (${reservation.reservationDate} ${reservation.reservationTime})`,
      text: `New Reservation:\nBooking ID: ${reservation.bookingId}\nCustomer: ${reservation.customerName}\nEmail: ${reservation.customerEmail}\nPhone: ${reservation.customerPhone}\nDate: ${reservation.reservationDate}\nTime: ${reservation.reservationTime}\nGuests: ${reservation.guestCount}\nTable: ${reservation.tableNumber}\nSpecial Note: ${reservation.specialRequest || 'None'}`,
      html: getOwnerEmailTemplate(reservation)
    };

    const ownerInfo = await transporter.sendMail(ownerMailOptions);
    results.owner = true;
    console.log(`[Email] Owner alert sent to ${ownerEmail} (ID: ${ownerInfo.messageId})`);
  } catch (err) {
    console.error(`[Email Error] Failed to send owner email alert: ${err.message}`);
  }

  return results;
};

module.exports = {
  initEmailTransporter,
  sendReservationEmails
};
