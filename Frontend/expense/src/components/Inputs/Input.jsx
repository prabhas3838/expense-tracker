// src/components/Inputs/Input.jsx
import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { validateEmail } from "../../utils/helper";

const Input = ({ value, onChange, label, type }) => {
  const [showpass, setshowpass] = useState(false);

  const toggleshowpass = () => {
    setshowpass(!showpass);
  };

  const inputType =
    type === "password" && showpass ? "text" : type;

  return (
    <div className="mb-4">
      {label && (
        <label className="block text-[11px] font-medium text-slate-600 mb-1">
          {label}
        </label>
      )}

      <div className="flex items-center gap-2 rounded-xl bg-slate-100 border border-slate-200 px-3 py-2 focus-within:border-violet-500 focus-within:bg-white transition">
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
        />

        {type === "password" && (
          <button
            type="button"
            onClick={toggleshowpass}
            className="shrink-0"
          >
            {showpass ? (
              <FaRegEye className="w-4 h-4 text-violet-600" />
            ) : (
              <FaRegEyeSlash className="w-4 h-4 text-slate-400" />
            )}
          </button>
        )}



        {}
      </div>
    </div>
  );
};

export default Input;
