import React from 'react'

// Tambahkan props di dalam kurung kurawal
function LabeledInput({ label, id, type, placeholder, name }) {
  return (
    <>
      <label htmlFor={id} className="block text-sm mb-2">
        {label} {/* Gunakan {label} agar dinamis */}
      </label>
      <input
        type={type} // Gunakan {type}
        className="py-3 pl-4 text-sm rounded-md w-full bg-special-mainBg border border-gray-03 text-gray-01 focus:border-black focus:outline-none focus:ring-0"
        placeholder={placeholder} // Gunakan {placeholder}
        name={name} // Gunakan {name}
        id={id} // Gunakan {id}
      />
    </>
  )
}

export default LabeledInput