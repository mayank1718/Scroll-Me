import React from "react";

const FormGroup = ({ label, type, value, onChange }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-slate-300" htmlFor={label}>
        {label.charAt(0).toUpperCase() + label.slice(1)}
      </label>
      <input
        value={value}
        onChange={onChange}
        className="bg-slate-800 outline-none text-slate-300 placeholder:text-slate-500 border border-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        type={type}
        id={label}
      />
    </div>
  );
};

export default FormGroup;
