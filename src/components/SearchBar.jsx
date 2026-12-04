import React, { useState } from 'react'

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');

  function onSearchChange(value) {
    setSearchTerm(value);
  };

  return (
    <div style={{width: '100%', display: 'flex', justifyContent: 'center'}}>
      <input
        type="text"
        placeholder="Search species..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
         style={{
          flex: 1,
          minWidth: '0',
          padding: '10px',
        }}
      />
    </div>
  )
}

export default SearchBar