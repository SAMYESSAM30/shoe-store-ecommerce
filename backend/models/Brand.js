import mongoose from 'mongoose';

const brandSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  nameAr: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: String,
  descriptionAr: String,
  logo: String,
  website: String,
  country: String,
  order: {
    type: Number,
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const Brand = mongoose.model('Brand', brandSchema);

export default Brand;

