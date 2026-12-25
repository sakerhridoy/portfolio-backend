import mongoose from 'mongoose';
import { imageSchema } from '../../utils/imageSchema.js';
import { statusField, orderField, ownerField, withContentJson } from '../../utils/contentFields.js';

export const VIDEO_CATEGORIES = [
  'Ads',
  'Remotion',
  'Talking Head',
  '2D Animation',
  '3D Animation',
];

const videoSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: VIDEO_CATEGORIES,
    },
    description: { type: String, default: '', trim: true },
    videoUrl: { type: String, default: '', trim: true },
    thumbnail: { type: imageSchema, default: () => ({}) },
    googleDriveUrl: { type: String, default: '', trim: true },
    socialLinks: { type: [String], default: [] },
    order: orderField,
    status: statusField,
    owner: ownerField,
  },
  { timestamps: true }
);

videoSchema.index({ status: 1, order: 1 });

withContentJson(videoSchema);

export const Video = mongoose.model('Video', videoSchema);

export default Video;
