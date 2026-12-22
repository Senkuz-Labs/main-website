// Derives the web logo files from icon.png (white artwork on black).
import sharp from 'sharp';

const crop = { left: 222, top: 170, width: 834, height: 814 };
const alpha = await sharp('icon.png').extract(crop).greyscale().resize(256, 250).raw().toBuffer();

const tint = (value) =>
  sharp({ create: { width: 256, height: 250, channels: 3, background: { r: value, g: value, b: value } } })
    .joinChannel(alpha, { raw: { width: 256, height: 250, channels: 1 } })
    .png();

await tint(255).toFile('public/logo-white.png');
await tint(10).toFile('public/logo-black.png');
await sharp('icon.png').extract(crop).resize(180, 180, { fit: 'contain', background: '#000' }).png().toFile('public/favicon.png');
