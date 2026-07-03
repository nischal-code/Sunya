import { useState, useRef, useEffect } from "react";
import { ChevronDown, Search } from "lucide-react";
import { COUNTRIES } from "../assets/assets";


function flag(code) {
  return code.toUpperCase().replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

export const COUNTRY_LIST = COUNTRIES.map((c) => ({ ...c, flag: flag(c.code) }));
export const DEFAULT_PHONE = { country: COUNTRY_LIST[118], number: "" }; // United States

export default function Phone({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef(null);

  const filtered = COUNTRY_LIST.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    function close(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="relative w-full" ref={ref}>
      <div className="flex items-end gap-3 border-b-2 border-gray-300 py-3 focus-within:border-[#000000]">
        <button type="button" onClick={() => setOpen((o) => !o)} className="flex items-center gap-1 text-gray-700">
          <span className="text-lg">{value.country.flag}</span>
          <span className="text-sm">{value.country.dial}</span>
          <ChevronDown size={13} className="text-gray-400" />
        </button>

        <span className="h-5 w-px bg-gray-300" />

        <div className="relative flex-1">
          <input
            type="tel"
            id="phone-number"
            required
            placeholder=" "
            value={value.number}
            onChange={(e) => onChange({ ...value, number: e.target.value.replace(/[^\d]/g, "") })}
            className="peer w-full bg-transparent outline-none"
          />
          <label
            htmlFor="phone-number"
            className=" cormorant pointer-events-none absolute left-0 top-0 text-gray-500 transition-all duration-200 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-[#000000] peer-valid:-top-3 peer-valid:text-sm peer-valid:text-[#000000]"
          >
            Phone Number*
          </label>
        </div>
      </div>

      {open && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-20 w-64 rounded-md border border-gray-200 bg-white shadow-lg">
          <div className="flex items-center gap-2 border-b border-gray-100 px-3 py-2">
            <Search size={14} className="text-gray-400" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country"
              className="w-full text-sm outline-none"
            />
          </div>
          <ul className="max-h-48 overflow-y-auto">
            {filtered.map((c) => (
              <li
                key={c.code}
                onClick={() => {
                  onChange({ ...value, country: c });
                  setOpen(false);
                  setQuery("");
                }}
                className="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50"
              >
                <span>{c.flag}</span>
                <span className="flex-1">{c.name}</span>
                <span className="text-gray-400">{c.dial}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}