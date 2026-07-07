import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
export function Footer() {
  const navigate = useNavigate();
  function go(location){
    console.log(location)
    if(location == "Home"){
      navigate("/")
    }else if(location == "Case Studies"){
      navigate("/case_studies")
    }else{
      navigate(`/${location.toLowerCase()}`)
    }
  }
  return (
    <footer className="text-black px-12 py-16 pb-8 z-10">
      <div className="max-w-300 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 pb-12 border-b border-black">

        <div>
          <div className="font-serif text-[1.3rem] font-bold">
            <img src={assets.logo} width={300} alt="" />
          </div>

          <p className="text-[0.85rem] text-black leading-7 mt-3">
            A creative studio crafting memorable digital experiences.
            We believe great design changes how people feel.
          </p>

          <div className="flex gap-4 mt-5">
            {["𝕏", "in", "ig", "gh"].map((s) => (
              <button
                key={s}
                className="w-8.5 h-8.5 rounded-full text-white bg-black hover:bg-amber-400 hover:shadow-lg transition duration-300 flex items-center justify-center text-sm"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[0.7rem] tracking-[0.18em] uppercase text-[#e07a4a] mb-5">
            Quick Link
          </h4>

          <ul className="flex flex-col gap-2.5">
            {["Home","Clients","Services","Case Studies", "About","Blogs","Contact"].map((l) => (
              <li key={l}>
                <button
                  onClick={() => go(l)}
                  className="text-[0.87rem] text-black/55 hover:text-black hover:cursor-pointer transition flex justify-center gap-3"
                >
                  <span>•</span><span>{l}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-[0.7rem] tracking-[0.18em] uppercase text-[#e07a4a] mb-5">
            Services
          </h4>

          <ul className="flex flex-col gap-2.5">
            {["Branding", "Web Design", "Consulting", "Strategy"].map((s) => (
              <li key={s}>
                <button className="text-[0.87rem] text-black/55 hover:text-black transition">
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-[0.7rem] tracking-[0.18em] uppercase text-[#e07a4a] mb-5">
            Legal
          </h4>

          <ul className="flex flex-col gap-2.5">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((l) => (
              <li key={l}>
                <button className="text-[0.87rem] text-black/55 hover:text-black transition">
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-300 mx-auto mt-8 flex flex-col md:flex-row justify-between items-center text-[0.78rem] text-black/30 gap-4">
        <span>© 2026 Folio Studio. All rights reserved.</span>
        <span>Crafted with care ♥</span>
      </div>
    </footer>
  );
}