from .text_to_audio import TextToAudio

def convert_text_to_audio(text: str):
    return TextToAudio().convert(text)