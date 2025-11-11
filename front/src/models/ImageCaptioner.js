import { pipeline } from '@huggingface/transformers';

class ImageCaptioner {
  static captioner = null;

  static async getCaptioner() {
    if (!this.captioner) {
      this.captioner = await pipeline(
        'image-to-text',
        'Xenova/vit-gpt2-image-captioning',
        { dtype: 'q8' }
      );
    }

    return this.captioner;
  }

  static async generateCaption(imgSrc) {
    const captioner = this.getCaptioner();

    return captioner
      .then((model) => model(imgSrc, { do_sample: true }))
      .then((results) => results[0].generated_text);
  }
}

export default ImageCaptioner;
