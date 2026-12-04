import React from 'react';
import SearchBar from './SearchBar';
import SpeciesButtonBar from './SpeciesButtonBar';


const Header = () => {
  return (
    <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
        <div>
            <h1>What's Around Me</h1>
        </div>

        <div>
            <SearchBar />
        </div> 

        <div>
            <SpeciesButtonBar />
        </div>  
    </header>
  )
}

export default Header