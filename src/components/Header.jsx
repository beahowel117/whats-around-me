import React from 'react';
import SearchBar from './SearchBar';
import SpeciesButton from './SpeciesButton';


const Header = ({ TYPES, selectedType, onTypeSelect }) => {
  return (
    <header >
        <h1>What's Around Me</h1>
        <SearchBar />   
        <div className="species-buttons">
            {TYPES.map((type) => (
                <SpeciesButton
                    key={type}
                    species={type}
                    onClick={() => onTypeSelect(type)}
                />
            ))}
        </div>
    </header>
  )
}

export default Header