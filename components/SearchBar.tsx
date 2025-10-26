
import React, { useState } from 'react';

interface SearchBarProps {
    onSearch: (query: string) => void;
    isLoading: boolean;
    initialQuery?: string;
}

const SearchIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading, initialQuery = "" }) => {
    const [query, setQuery] = useState(initialQuery);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto">
            <div className="relative flex items-center">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for videos..."
                    className="w-full pl-12 pr-4 py-3 bg-brand-surface border-2 border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300 text-brand-text placeholder-brand-text-secondary"
                    disabled={isLoading}
                />
                <div className="absolute left-4">
                    <SearchIcon className="w-6 h-6 text-brand-text-secondary" />
                </div>
                 <button 
                    type="submit" 
                    className="absolute right-2 bg-brand-primary hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-full transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
                    disabled={isLoading}
                >
                    {isLoading ? '...' : 'Search'}
                </button>
            </div>
        </form>
    );
};

export default SearchBar;
