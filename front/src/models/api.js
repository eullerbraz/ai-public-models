import ImageCaptioner from './ImageCaptioner';

async function generateCaption(imgSrc) {
  return ImageCaptioner.generateCaption(imgSrc);
}

export default generateCaption;
