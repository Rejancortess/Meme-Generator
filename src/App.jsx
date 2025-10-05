import { useState, useEffect } from 'react';

import trollFace from './assets/Troll Face.svg';
import memeImg from './assets/meme.png';

function App() {
  const [meme, setMeme] = useState({
    topText: 'Shut up',
    bottomText: 'And take my money',
    imgUrl: memeImg,
  });
  const [memeArr, setMemeArr] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRender, setIsrenderImg] = useState(true);

  function handleChange(event) {
    const { name, value } = event.target;
    setMeme(prev => ({
      ...prev,
      [name]: value,
    }));
  }

  useEffect(() => {
    const getMeme = async () => {
      try {
        const res = await fetch('https://api.imgflip.com/get_memes');
        const data = await res.json();
        setMemeArr(data.data.memes.map(meme => meme.url));
      } catch (err) {
        console.error(err.message);
      }
    };
    getMeme();
  }, []);

  function generateMeme() {
    setIsGenerating(true);
    setIsrenderImg(false);

    setTimeout(() => {
      const randomMeme = Math.floor(Math.random() * memeArr.length);
      setMeme(prev => ({ ...prev, imgUrl: memeArr[randomMeme] }));
      setIsGenerating(false);
    }, 800);
  }

  console.log(memeImg);

  return (
    <>
      <main className="mt-10 h-220 w-250 rounded-lg bg-white shadow-lg">
        <section className="flex h-25 w-full items-center gap-5 bg-linear-to-bl from-[#A626D3] to-[#672280]">
          <img className="ml-15 w-15" src={trollFace} alt="troll face image" />
          <h1 className="text-3xl font-bold text-white">Meme Generator</h1>
        </section>
        <section className="mx-auto mt-10 h-50 w-200">
          <div className="flex flex-col">
            <div className="mb-10 flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <label className="text-2xl text-[#374151]">Top text</label>
                <input
                  className="w-95 rounded-xl border-1 border-gray-300 p-3 text-2xl"
                  name="topText"
                  value={meme.topText}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-2xl text-[#374151]">Bottom text</label>
                <input
                  className="w-95 rounded-xl border-1 border-gray-300 p-3 text-2xl"
                  name="bottomText"
                  value={meme.bottomText}
                  onChange={handleChange}
                />
              </div>
            </div>
            <button
              onClick={() => generateMeme()}
              disabled={isGenerating}
              className={`h-20 rounded-lg px-5 py-2 text-3xl font-bold text-white transition-all duration-200 ${
                isGenerating
                  ? 'cursor-not-allowed bg-gray-400'
                  : 'cursor-pointer bg-[#A626D3] hover:bg-[#8721c5] active:scale-95'
              }`}
            >
              {isGenerating ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  Loading...
                </div>
              ) : (
                'Get new meme image'
              )}
            </button>
          </div>
        </section>
        <section
          style={{
            backgroundImage: `url(${isRender ? memeImg : meme.imgUrl})`,
          }}
          className="relative mx-auto mt-10 flex h-110 w-200 flex-col justify-between bg-contain bg-center bg-no-repeat py-5 text-center"
        >
          <p className="meme-text text-4xl font-black tracking-wide uppercase">
            {meme.topText}
          </p>
          <p className="meme-text text-4xl font-black tracking-wide uppercase">
            {meme.bottomText}
          </p>
        </section>
      </main>
    </>
  );
}

export default App;
