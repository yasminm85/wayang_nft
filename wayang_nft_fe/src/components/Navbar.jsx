import { NavLink } from "react-router-dom"
import { useState, useEffect } from "react"

const Navbar = () => {
  const [menuActive, setMenuActive] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const handleClick = () => {
    setMenuActive(!menuActive)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div
      className={`navbar fixed w-full z-50 transition-all ${
        scrolled
          ? "bg-[#F6F4EE]/90 backdrop-blur-md border-b border-[#E6B85C]/30 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="navbar-box flex items-center justify-between py-4">
          {/* Logo */}
          <div className="logo">
            <h1 className="font-[Cinzel] text-2xl md:text-3xl tracking-wide text-[#0B0B0B] font-bold">
                Wayang NFT
            </h1>
          </div>

          {/* Menu */}
          <div
            className={`menu flex gap-8 absolute md:static left-1/2 -translate-x-1/2 md:left-0 md:-translate-x-0 flex-col md:flex-row w-11/12 md:w-auto text-center ${
              menuActive
                ? "top-16 opacity-100"
                : "-top-72 opacity-0 md:opacity-100"
            } md:top-auto transition-all duration-500 bg-[#F6F4EE] md:bg-transparent rounded-xl md:rounded-none shadow-md md:shadow-none py-6 md:py-0`}
          >
            <NavLink
              to={""}
              className="text-[#0B0B0B] font-medium hover:text-[#F5C542] transition"
            >
              Beranda
            </NavLink>
            <NavLink
              to={"gallery"}
              className="text-[#0B0B0B] font-medium hover:text-[#F5C542] transition"
            >
              Gallery
            </NavLink>
            <NavLink
              to={"mint"}
              className="text-[#0B0B0B] font-medium hover:text-[#F5C542] transition"
            >
              Mint NFT
            </NavLink>
            <NavLink
              to={"about-us"}
              className="text-[#0B0B0B] font-medium hover:text-[#F5C542] transition"
            >
              About Us
            </NavLink>
          </div>

          {/* Menu Button (Mobile) */}
          <div
            className="menu-btn md:hidden block text-[#234C7A] cursor-pointer"
            onClick={handleClick}
          >
            <i className="ri-menu-3-line ri-2x"></i>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
