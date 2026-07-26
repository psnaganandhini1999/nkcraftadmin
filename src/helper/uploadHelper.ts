import axios from 'axios';
import { API, DOMAIN } from './helper';

/**
 * Compresses an image file in the browser using HTML5 Canvas.
 * Returns a promise that resolves with the compressed File object.
 */
export const compressImage = (file: any, maxWidth = 1200, maxHeight = 1200, quality = 0.75) => {
  return new Promise((resolve, reject) => {
    // Only process image files
    if (!file || !file?.type?.startsWith('image/')) {
      return resolve(file);
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event: any) => {
      const img: any = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate aspect ratio
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx: any = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Canvas compression failed'));
              return;
            }
            const compressedFile = new File([blob], file.name, {
              type: file.type || 'image/jpeg',
              lastModified: Date.now(),
            });
            resolve(compressedFile);
          },
          file.type || 'image/jpeg',
          quality
        );
      };
      img.onerror = (err: any) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
};

/**
 * Obtains signed upload parameters from the backend, compresses the image,
 * and uploads it directly from the browser to Cloudinary.
 * Returns the secure_url of the uploaded image.
 */
export const uploadToCloudinary = async (file: any, token: any) => {
  try {
    if (!file) throw new Error("No file provided for upload");

    // 1. Compress image first
    const compressedFile: any = await compressImage(file);

    // 2. Upload to the backend api/upload endpoint which uploads to Cloudinary on our behalf
    const formData = new FormData();
    formData.append('image', compressedFile);

    const res: any = await axios.post(`${DOMAIN + API.UPLOAD_IMAGE}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
    });
    console.log(res, "images");
    
    if (res?.data?.images) {
      return res?.data?.images[0]?.url;
    } else {
      throw new Error("Invalid response from server upload");
    }
  } catch (err: any) {
    console.error("Cloudinary upload failed:", err);
    throw new Error(err.response?.data?.message || err.message || "Failed to upload image. Please try again.");
  }
};
