import { useState } from "react";
import Background from "../components/Background";

const Mint = () => {
  const [formData, setFormData] = useState({
    gif: null,
    name: "",
    story: "",
    royalty: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Minting NFT with data:", formData);
  };

  const handlePreview = () => {
    console.log("Preview NFT:", formData);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 md:px-10 py-20 relative"
    >
    <Background/>
      <div
        className="w-full max-w-2xl backdrop-blur-xl rounded-2xl shadow-lg p-8 relative z-10 mt-10"
        style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid #EAE7DC" }}
      >
        {/* Judul */}
        <h1 className="text-3xl font-bold mb-8 text-center bg-clip-text text-stone-950">
            Mint Your Wayang NFT
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Upload GIF */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-stone-950">
              Upload GIF
            </label>
            <input
              type="file"
              name="gif"
              accept="image/gif"
              onChange={handleChange}
              className="w-full rounded-lg px-4 py-2 text-sm"
              style={{
                border: "1px solid #EAE7DC",
                backgroundColor: "transparent",
                color: "#000000",
              }}
            />
          </div>

          {/* Nama Wayang */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-stone-950">
              Nama Wayang
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Masukkan nama wayang"
              className="w-full rounded-lg px-4 py-2 focus:outline-none"
              style={{
                border: "1px solid #EAE7DC",
                backgroundColor: "transparent",
                color: "#000000",
              }}
            />
          </div>

          {/* Cerita & Filosofi */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-stone-950">
              Cerita & Filosofi
            </label>
            <textarea
              name="story"
              value={formData.story}
              onChange={handleChange}
              placeholder="Tuliskan cerita atau filosofi NFT anda"
              rows="4"
              className="w-full rounded-lg px-4 py-2 focus:outline-none"
              style={{
                border: "1px solid #EAE7DC",
                backgroundColor: "transparent",
                color: "#000000",
              }}
            />
          </div>

          {/* Royalti */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-stone-950">
              Royalti (%)
            </label>
            <input
              type="number"
              name="royalty"
              value={formData.royalty}
              onChange={handleChange}
              placeholder="0 - 100"
              className="w-full rounded-lg px-4 py-2 focus:outline-none"
              style={{
                border: "1px solid #EAE7DC",
                backgroundColor: "transparent",
                color: "#000000",
              }}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-6 justify-center mt-6">
            <button
              type="button"
              onClick={handlePreview}
              className="px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition"
              style={{
                backgroundColor: "#FF6B35",
                color: "white"
                }}
            >
              Preview
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition"
              style={{
                backgroundColor: "#B8452A",
                color: "white"
                }}
            >
              Mint NFT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Mint;

