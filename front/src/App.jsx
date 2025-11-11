import { useState } from 'react';
import './App.css';
import { generateCaption, translate } from './models/api';

function App() {
  const [imgSrc, setImgSrc] = useState(null);
  const [caption, setCaption] = useState('<Caption>');
  const [captionPTBR, setCaptionPTBR] = useState('<Legenda>');

  async function addCaption() {
    setCaption('Generating caption...');

    const caption = await generateCaption(imgSrc);

    setCaption(caption);

    setCaptionPTBR('Traduzindo...');

    const captionPTBR = await translate(caption);

    setCaptionPTBR(captionPTBR);
  }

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
      </div>
    </>
  );
}

export default App;
