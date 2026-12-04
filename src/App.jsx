import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import Header from './components/Header'

const TYPES = ['All', 'Birds', 'Plants', 'Insects', 'Mammals']

const SPECIES = [
  { id: 1, name: 'Northern cardinal', scientificName: 'Cardinalis cardinalis', type: 'Birds', count: 1284 },
  { id: 2, name: 'Monarch', scientificName: 'Danaus plexippus', type: 'Insects', count: 642 },
]

function App() {


  return (
    <div className="App">
      <Header types={TYPES} selectedType={selectedType} onTypeSelect={setSelectedType } />
      <main>
        {SPECIES.filter(species => selectedType === 'All' || species.type === selectedType).map(species => (
          <Card key={species.id} species={species} />
        ))}
      </main>
    </div>
  )
}

export default App
