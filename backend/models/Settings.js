import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  general: {
    storeName: { type: String, default: 'متجر الأحذية' },
    storeEmail: { type: String, default: 'info@shoestore.com' },
    storePhone: { type: String, default: '' },
    storeAddress: { type: String, default: '' },
    currency: { type: String, default: 'EGP' },
    language: { type: String, default: 'ar' }
  },
  shipping: {
    freeShippingThreshold: { type: Number, default: 500 },
    shippingCost: { type: Number, default: 50 },
    shippingMethods: { type: [String], default: ['standard', 'express'] }
  },
  payment: {
    stripeEnabled: { type: Boolean, default: true },
    stripeSecretKey: { type: String, default: '' },
    stripePublishableKey: { type: String, default: '' },
    cashOnDelivery: { type: Boolean, default: true },
    bankTransfer: { type: Boolean, default: true }
  },
  notifications: {
    emailNotifications: { type: Boolean, default: true },
    orderNotifications: { type: Boolean, default: true },
    lowStockAlerts: { type: Boolean, default: true }
  }
}, {
  timestamps: true
});

// Ensure only one settings document exists
settingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

export default mongoose.model('Settings', settingsSchema);

