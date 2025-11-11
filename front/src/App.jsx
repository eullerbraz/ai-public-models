import { useState } from 'react';
import './App.css';

function App() {
  const [imgSrc, setImgSrc] = useState(null);
  const [caption, setCaption] = useState('');

  function generateCaption() {
    setCaption('A beautiful scenery with mountains and a lake.');
  }

  return (
    <>
      <h1>Caption Generator</h1>

      <div className='url-form'>
        <input onChange={(e) => setImgSrc(e.target.value)}></input>
        <button onClick={generateCaption}>Generate</button>
      </div>

      <div className='captioned-image'>
        <img height={200} style={{ marginBottom: '10px' }} src={imgSrc}></img>
        <span>{caption}</span>
      </div>
    </>
  );
}

export default App;
