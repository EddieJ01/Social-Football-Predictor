import countries from "country-list";

const countryOptions = countries.getData(); // [{ code: "US", name: "United States" }, ...]

import { useState, useMemo } from 'react';

interface CountrySelectProps {
    value: string;
    onChange: (e: React.SetStateAction<string>) => void;
    required?: boolean
}

function CountrySelect({ value, onChange, required = false }: CountrySelectProps) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredOptions = useMemo(() => {
        return countryOptions.filter((c) =>
            c.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    return (
        <div className="mb-4">
            <input
                type="text"
                placeholder="Search country..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-10 mb-2 rounded-lg bg-surface border border-border text-white pl-2 text-sm focus:border-secondary outline-none"
            />

            <select
                className="w-full h-12 rounded-lg bg-surface border border-border text-white pl-2 text-sm focus:border-secondary outline-none"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                required={required}
            >
                <option value="" disabled>
                    Select a country
                </option>
                {filteredOptions.map((c) => (
                    <option key={c.code} value={c.code}>
                        {c.name}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default CountrySelect;