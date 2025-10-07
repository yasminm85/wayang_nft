import React from 'react'
import Background from '../components/Background'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { EffectCoverflow, Pagination } from 'swiper/modules';

const Gallery = () => {
  const artworks = [
  {
    img: "/assets/gambar1.jpg",
    title: "Pertarungan Rahwana vs Rama",
    desc: "pertarungan abadi antara kebaikan & kejahatan, cahaya pasti mengalahkan kegelapan.",
    info: "Medium, dimension, artist info",
  },
  {
    img: "/assets/gambar2.jpg",
    title: "Pandawa (Ksatria Dharma)",
    desc: "perjuangan menegakkan kebenaran meski dilawan oleh adharma (Kurawa).",
    info: "Medium, dimension, artist info",
  },
  {
    img: "/assets/gambar3.jpg",
    title: "Rahwana Menculik Shinta",
    desc: "nafsu & keserakahan (Rahwana) vs kesucian (Shinta).",
    info: "Medium, dimension, artist info",
  },
  {
    img: "/assets/gambar4.jpg",
    title: "Rama & Shinta",
    desc: "cinta suci, kesetiaan, dan pengorbanan.",
    info: "Medium, dimension, artist info",
  },
  {
    img: "/assets/gambar5.jpg",
    title: "Kisah Arjuna dengan para Dewi",
    desc: "keseimbangan ksatria (kekuatan) dengan kelembutan (kebijaksanaan & cinta).",
    info: "Medium, dimension, artist info",
  },
];

  return (
    <div className='gallery py-40'>
      <Background/>
      <div className="container mx-auto px-2">
        <h1 className='text-center text-5xl md:text-6xl/tight font-semibold mb-4'>Gallery</h1>
        <p className='text-center md:text-base/loose text-sm/loose mb-10'>Berikut merupakan kumpulan Wayang dengan filosofinya masing-masing</p>
      </div>
      <div className="w-full  flex flex-col items-center justify-center text-white">
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 200,
          modifier: 2.5,
          }}
          pagination={{ clickable: true }}
          modules={[EffectCoverflow, Pagination]}
          className="w-full"
        >
        {artworks.map((art, index) => (
        <SwiperSlide
        key={index}
        className="bg-black/65 rounded-2xl p-4 shadow-lg max-w-md"
        >
        <img
        src={art.img}
        alt={art.title}
        className="rounded-xl w-full h-64 object-cover"
        />
        <div className="mt-4">
        <h2 className="text-xl font-bold">{art.title}</h2>
        <p className="text-sm italic mt-1">{art.desc}</p>
        <p className="text-xs text-gray-400 mt-2">{art.info}</p>
        </div>
        </SwiperSlide>
        ))}
        </Swiper>
        </div>
    </div>
  )
}

export default Gallery