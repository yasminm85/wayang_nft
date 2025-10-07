import Background from "../components/Background"
import { NavLink } from "react-router-dom"
import Mint from "./Mint"
import GununganPixel from "../components/GununganPixel"
import FeatureCarousel from "../components/FeatureCarousel"
import TaglineCarousel from "../components/TaglineCarousel"


const Homepage = () => {
  return (
    <div className='homepage pt-16' >
    <Background/>
        <div className="container mx-auto px-2">
            {/* Hero */}
            <div className="hero grid md:grid-cols-2 items-center grid-cols-1 lg:pt-0 pt-16">
                <div className="text-center md:text-left">
                    <h1 className="text-black xl:text-7xl/tight font-semibold mb-2 lg:text-7xl/tight text-6xl">
                        When Tradition <br /> Meets Inovation
                    </h1>
                    <p className="lg:text-base/loose opacity-75 text-sm/loose text-[#1c1a17] ">
                        NFT Wayang adalah ruang pertemuan antara budaya Nusantara dan teknologi blockchain. Sebuah langkah untuk menjaga warisan, sekaligus membawanya ke masa depan digital.
                    </p>
                    <div className="mt-6 ">
                        <NavLink to="/mint" className="bg-[#D4AF37] w-fit text-white p-3 text-lg hover:bg-[#F5C542]">
                        Join the legacy
                        </NavLink>
                    </div>
                </div>
                <img src="assets\gunungan wayang 1.png" alt="Hero Image" className="w-full md:block hidden"/>
            </div>

            {/* About Us */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center pt-20 mt-20">
                <div className="flex justify-center order-2 md:order-1">
                    <TaglineCarousel/>
                </div>
                <div className="order-1 md:order-2">
                    <h2 className="text-3xl md:text-4xl text-whiteSmoke mb-6 text-center md:text-center font-semibold">
                    Tentang Wayang NFT
                    </h2>
                    <p className="text-coolGray leading-relaxed text-center md:text-left max-w-xl mx-auto">
                        Kami percaya bahwa budaya tidak seharusnya hanya tinggal di masa lalu ia harus hidup, berkembang, dan menyesuaikan diri dengan dunia modern.
                        Wayang NFT lahir dari semangat itu: menjembatani kearifan tradisional Nusantara dengan teknologi blockchain yang transparan dan abadi.
                    </p>
                </div>
            </div>

            {/* FEATURES */}
            <div className="relative py-24 mt-32 mb-32">
            <div className="relative z-10 max-w-6xl mx-auto text-center">
                <h1 className="text-3xl md:text-4xl mb-8 text-whiteSmoke font-semibold">
                Apa benefit Wayang NFT?
                </h1>
                <p className="text-coolGray text-base mb-12 max-w-3xl mx-auto leading-relaxed">
                Ketika Tradisi Menjadi Teknologi, dan Setiap Wayang Menemukan Jiwa Barunya di Blockchain
                </p>
                <FeatureCarousel/>
            </div>
            </div>

        </div>
    </div>
  )
}

export default Homepage