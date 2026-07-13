import countries from "country-list";

const countryOptions = countries.getData(); // [{ code: "US", name: "United States" }, ...]

function CountrySelect({ value, onChange, required = false }) {
    return (
        <select
            className="w-full h-12 mb-4 rounded-lg bg-surface border border-border text-white pl-2 text-sm focus:border-secondary outline-none"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
        >
            <option value="" disabled>
                Select a country
            </option>
            {countryOptions.map((c) => (
                <option key={c.code} value={c.code}>
                    {c.name}
                </option>
            ))}
        </select>
    );
}

export default CountrySelect;