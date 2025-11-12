import { useEffect, useRef, useState } from 'react';
import './App.css';
import { convertToAudio, generateCaption, translate } from './models/api';

function App() {
  const [imgSrc, setImgSrc] = useState(null);
  const [caption, setCaption] = useState('<Caption>');
  const [captionPTBR, setCaptionPTBR] = useState('<Legenda>');
  const [audioSrc, setAudioSrc] = useState(null);

  const captionAudio = useRef();

  async function addCaption() {
    setCaption('Generating caption...');

    const caption = await generateCaption(imgSrc);

    setCaption(caption);

    setCaptionPTBR('Traduzindo...');

    const captionPTBR = await translate(caption);

    setCaptionPTBR(captionPTBR);

    const audioUrl = await convertToAudio(captionPTBR);

    const audioSrc = `http://localhost:5000/${audioUrl}`;

    setAudioSrc(audioSrc);
  }

  useEffect(() => {
    if (audioSrc && captionAudio.current) {
      captionAudio.current.pause();

      captionAudio.current.load();

      captionAudio.current.play();
    }
  }, [audioSrc]);

  return (
    <>
      <h1>Caption Generator</h1>

      <div className='url-form'>
        <input onChange={(e) => setImgSrc(e.target.value)}></input>
        <button onClick={addCaption}>Generate</button>
      </div>

      <div className='captioned-image'>
        <img height={200} style={{ marginBottom: '10px' }} src={imgSrc}></img>
        <span>{caption}</span>
        <span>{captionPTBR}</span>
        <audio controls ref={captionAudio}>
          <source src={audioSrc} type='audio/wav' />
        </audio>
      </div>
    </>
  );
}

export default App;
