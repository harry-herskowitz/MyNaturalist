import { CATEGORIES, ORIGINS, QUALITIES } from "../constants.js";

function Select({ label, value, options, onChange }) {
  return (
    <label>
      {label}{" "}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

// The three filters shared by the home and profile pages.
// filters: { category, origin, quality }; onChange receives a partial update.
export default function FilterSelects({ filters, onChange }) {
  return (
    <>
      <Select
        label="Category"
        value={filters.category}
        options={CATEGORIES}
        onChange={(category) => onChange({ category })}
      />
      <Select
        label="Origin"
        value={filters.origin}
        options={ORIGINS}
        onChange={(origin) => onChange({ origin })}
      />
      <Select
        label="Confirmation"
        value={filters.quality}
        options={QUALITIES}
        onChange={(quality) => onChange({ quality })}
      />
    </>
  );
}
