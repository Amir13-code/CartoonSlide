import { useState } from "react";

function Slider() {
  const images = [
    "https://pngimg.com/d/tom_and_jerry_PNG43.png",
    "https://image.hurimg.com/i/hurriyet/90/770x0/5a0947c02269a24248b1c068.jpg",
    "https://pngimg.com/uploads/tom_and_jerry/tom_and_jerry_PNG38.png",
    "https://www.pngmart.com/files/7/Jerry-PNG-Picture.png"
  ];

  const [nowImage, setnowImage] = useState(0);
  const prevSlide = () => {
    setnowImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };
  const nextSlide = () => {
    setnowImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
  return (
    <div className="w-full max-w-3xl mx-auto mt-10 relative overflow-hidden rounded-2xl shadow-lg">
      <img
        src={images[nowImage]}
        alt="slider"
        className="w-full h-64 object-contain transition-all duration-500"
      />
      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-black text-gray-700 px-3 py-1 rounded-full shadow transition"
      >
        ◀
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-black text-gray-700 px-3 py-1 rounded-full shadow transition"
      >
        ▶
      </button>
    </div>
  );
}

export default Slider;
