import { useState } from "react";

const OPTIONS = ["Video Production", "Social Media Management", "⁠Post-Production & Editing", "Content Creation","⁠Digital Marketing","White-Label Wedding Video Editing"];

// Controlled component: parent owns the selected list, this just renders + toggles
export default function ServiceTags({ value, onChange, options = OPTIONS }) {
  function toggle(option) {
    if (value.includes(option)) {
      onChange(value.filter((o) => o !== option));
    } else {
      onChange([...value, option]);
    }
  }

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {options.map((option) => {
        const active = value?.includes(option);
        return (
          <button
            key={option}
            type="button"
            onClick={() => toggle(option)}
            aria-pressed={active}
            className={`rounded-lg font-['Montserrat',sans-serif] text-[10px] tracking-[0.18em] uppercase px-1 py-2 cursor-pointer transition-all duration-200 border ${
              active
                ? "bg-[#000000] text-white border-[#000000]"
                : "bg-transparent text-[#000000] border-[rgba(0,0,0,0.35)] hover:border-[rgba(0,0,0,0.6)]"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}