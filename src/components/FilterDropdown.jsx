import React from 'react'
import { ChevronDown } from 'lucide-react'

const FilterDropdown = ({ label, value, onChange, options }) => {
  return (
    <div className="relative">
      <label className="block text-sm font-medium text-text-secondary mb-2">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="input-field appearance-none pr-10"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary pointer-events-none" />
      </div>
    </div>
  )
}

export default FilterDropdown