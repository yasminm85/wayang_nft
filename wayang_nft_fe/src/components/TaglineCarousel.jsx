import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const TaglineCarousel = () => {
  const taglines = [
    "Warisan Nusantara, Hidup di Dunia Digital.",
    "Dari Kulit ke Blockchain — Wayang Menembus Waktu.",
    "Ketika Budaya Bertemu Masa Depan.",
    "Setiap NFT Adalah Kisah, Setiap Kolektor Adalah Dalang.",
  ];

  return (
    <div className="tagline-swiper w-full flex justify-center items-center py-10 relative overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        allowTouchMove={false}
        className="w-full max-w-2xl h-24 md:h-28 flex items-center justify-center"
      >
        {taglines.map((text, index) => (
          <SwiperSlide
            key={index}
            className="flex items-center justify-center text-center"
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <h2 className="text-xl md:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#C28E0E] via-[#E3B23C] to-[#C28E0E] drop-shadow-sm transition-all duration-700">
              {text}
            </h2>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TaglineCarousel;
