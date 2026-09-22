// Fill these in from your Cloudinary dashboard:
// - CLOUD_NAME: shown on your Cloudinary console home page
// - UPLOAD_PRESET: Settings -> Upload -> Upload presets -> Add upload preset
//   Set "Signing Mode" to "Unsigned" so the browser can upload directly.
export const CLOUDINARY_CLOUD_NAME = 'your-cloud-name';
export const CLOUDINARY_UPLOAD_PRESET = 'your-unsigned-preset';

export async function uploadImageToCloudinary(file) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
    { method: 'POST', body: formData }
  );

  if (!res.ok) {
    throw new Error('Image upload failed');
  }

  const data = await res.json();
  return data.secure_url;
}