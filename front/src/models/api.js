import ImageCaptioner from './ImageCaptioner';

async function generateCaption(imgSrc) {
  return ImageCaptioner.generateCaption(imgSrc);
}

async function translate(captionENG) {
  const response = await fetch('http://localhost:3000/translate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text: captionENG }),
  });

  const data = await response.json();

  return data.translated_text;
}

async function convertToAudio(captionPTBR) {
  const response = await fetch('http://localhost:5000/text-to-audio', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text: captionPTBR }),
  });

  const data = await response.json();

  return data.url;
}

export { convertToAudio, generateCaption, translate };
