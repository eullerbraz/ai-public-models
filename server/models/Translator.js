class Translator {
  static translator = null;

  static async getTranslator() {
    if (!this.translator) {
      const { pipeline } = await import('@huggingface/transformers');

      this.translator = await pipeline(
        'translation',
        'Xenova/nllb-200-distilled-600M',
        { dtype: 'q8' }
      );
    }

    return this.translator;
  }

  static async translate(textENG) {
    const translator = this.getTranslator();

    return translator
      .then((model) =>
        model(textENG, { src_lang: 'eng_Latn', tgt_lang: 'por_Latn' })
      )
      .then((results) => results[0].translation_text);
  }
}

module.exports = Translator;
