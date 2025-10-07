import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const features = [
  {
    title: "Koleksi Wayang Eksklusif",
    desc: "Setiap NFT merepresentasikan karakter wayang dengan filosofi unik dan nilai budaya tinggi.",
    img: "/assets/gambar1.jpg",
  },
  {
    title: "Teknologi Blockchain",
    desc: "Dibangun di atas teknologi Web3, menjamin keaslian dan kepemilikan setiap karya wayang.",
    img: "/assets/gambar2.jpg",
  },
  {
    title: "Royalti untuk Kreator",
    desc: "Dukung seniman lokal melalui sistem royalti otomatis di setiap transaksi NFT wayang.",
    img: "/assets/gambar3.jpg",
  },
  {
    title: "Visual Pixel Wayang",
    desc: "Desain pixel art yang memadukan tradisi dan teknologi dengan sentuhan modern.",
    img: "/assets/gambar4.jpg",
  },
];

const FeatureCarousel = () => {
  return (
    <div className="w-full py-20 relative overflow-hidden">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={40}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="max-w-6xl mx-auto"
      >
        {features.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="backdrop-blur-lg bg-white/40 border border-white/30 rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:scale-105 transition-all duration-300">
              <img
                src={item.img}
                alt={item.title}
                className="w-32 h-32 object-contain mb-4"
              />
              <h3 className="text-xl font-semibold text-[#4a3b2e] mb-2">
                {item.title}
              </h3>
              <p className="text-[#6b5b4a] text-sm">{item.desc}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FeatureCarousel;
