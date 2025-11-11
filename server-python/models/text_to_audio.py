from transformers import AutoProcessor, BarkModel


def pipeline(model_name: str):
    processor = AutoProcessor.from_pretrained(model_name)
    model = BarkModel.from_pretrained(model_name)

    model = model.to_bettertransformer()

    def pipe(text: str):
        model_input = processor(text, voice_preset='v2/pt_speaker_8')
        
        audio = model.generate_speech(**model_input)

        return audio

    return pipe

class TextToAudio:
    def __init__(self):
        model_name = 'suno/bark-small'
        self.pipe = pipeline(model_name)

    def convert(self, text: str):
        return self.pipe(text)