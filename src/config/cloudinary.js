import { v2 as cloudinary } from 'cloudinary';
import config from './env.js';

export const getCloudinary = () => {
  const cfg = config.cloudinary.saker;

  // Configure global Cloudinary v2 instance with tenant-specific credentials
  cloudinary.config({
    cloud_name: cfg.cloudName,
    api_key: cfg.apiKey,
    api_secret: cfg.apiSecret,
    secure: true,
  });

  return cloudinary;
};

export const getFolder = () => {
  return 'saker_portfolio';
};

export const isCloudinaryConfigured = () => {
  const cfg = config.cloudinary.saker;
  return Boolean(cfg.cloudName && cfg.apiKey && cfg.apiSecret);
};

