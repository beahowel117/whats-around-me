import React, { useState } from 'react'

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');

  function onSearchChange(value) {
    setSearchTerm(value);
  };
  
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search species..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar