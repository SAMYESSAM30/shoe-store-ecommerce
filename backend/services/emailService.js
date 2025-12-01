import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Email templates
const templates = {
  orderConfirmation: (order) => ({
    subject: `تأكيد الطلب #${order._id.toString().slice(-8)}`,
    html: `
      <div style="font-family: Arial, sans-serif; direction: rtl; text-align: right;">
        <h2>شكراً لك على طلبك!</h2>
        <p>تم استلام طلبك بنجاح وسيتم معالجته قريباً.</p>
        <h3>تفاصيل الطلب:</h3>
        <p><strong>رقم الطلب:</strong> ${order._id.toString().slice(-8)}</p>
        <p><strong>الإجمالي:</strong> ${order.totalPrice.toFixed(2)} ج.م</p>
        <p><strong>طريقة الدفع:</strong> ${order.paymentMethod}</p>
        <h3>عنوان الشحن:</h3>
        <p>${order.shippingAddress?.address}<br>
        ${order.shippingAddress?.city}, ${order.shippingAddress?.governorate}</p>
      </div>
    `
  }),
  
  orderStatusUpdate: (order, status) => {
    const statusMap = {
      processing: 'قيد المعالجة',
      shipped: 'تم الشحن',
      delivered: 'تم التسليم',
      cancelled: 'ملغي'
    };
    
    return {
      subject: `تحديث حالة الطلب #${order._id.toString().slice(-8)}`,
      html: `
        <div style="font-family: Arial, sans-serif; direction: rtl; text-align: right;">
          <h2>تحديث حالة الطلب</h2>
          <p>تم تحديث حالة طلبك إلى: <strong>${statusMap[status] || status}</strong></p>
          <p><strong>رقم الطلب:</strong> ${order._id.toString().slice(-8)}</p>
          ${order.trackingNumber ? `<p><strong>رقم التتبع:</strong> ${order.trackingNumber}</p>` : ''}
        </div>
      `
    };
  },
  
  passwordReset: (token, name) => ({
    subject: 'إعادة تعيين كلمة المرور',
    html: `
      <div style="font-family: Arial, sans-serif; direction: rtl; text-align: right;">
        <h2>مرحباً ${name}</h2>
        <p>لقد طلبت إعادة تعيين كلمة المرور. اضغط على الرابط التالي:</p>
        <p><a href="${process.env.FRONTEND_URL}/reset-password/${token}">إعادة تعيين كلمة المرور</a></p>
        <p>إذا لم تطلب هذا، يمكنك تجاهل هذه الرسالة.</p>
      </div>
    `
  })
};

// Send email
export const sendEmail = async (to, templateName, data) => {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('Email service not configured. Email would be sent to:', to);
      return { success: true, message: 'Email service not configured' };
    }

    const template = templates[templateName];
    if (!template) {
      throw new Error(`Template ${templateName} not found`);
    }

    const emailContent = typeof template === 'function' ? template(data) : template;

    const info = await transporter.sendMail({
      from: `"${process.env.STORE_NAME || 'متجر الأحذية'}" <${process.env.SMTP_USER}>`,
      to,
      ...emailContent
    });

    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: error.message };
  }
};

// Send order confirmation
export const sendOrderConfirmation = async (order, userEmail) => {
  return sendEmail(userEmail, 'orderConfirmation', order);
};

// Send order status update
export const sendOrderStatusUpdate = async (order, status, userEmail) => {
  return sendEmail(userEmail, 'orderStatusUpdate', { order, status });
};

// Send password reset
export const sendPasswordReset = async (token, userEmail, userName) => {
  return sendEmail(userEmail, 'passwordReset', { token, name: userName });
};

export default {
  sendEmail,
  sendOrderConfirmation,
  sendOrderStatusUpdate,
  sendPasswordReset
};

