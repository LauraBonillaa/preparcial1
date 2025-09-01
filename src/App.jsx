import { useState } from 'react'
import './App.css'
import CardList from './components/CardList/cardlist'
import CardFavorites from './components/CardFavorites/cardfavorites'

function App() {
  const [search, setSearch] = useState("")
  const [characters, setCharacters] = useState([])
  const [favorites, setFavorites] = useState([])

  const handleSearch = async () => {
    if (search.trim() === "") {
      setCharacters([])
      return
    }

    try {
      const url = `https://rickandmortyapi.com/api/character/?name=${search}`
      const response = await fetch(url)
      const data = await response.json()
      
      if (data.results) {
        setCharacters(data.results)
      } else {
        setCharacters([])
      }
    } catch (error) {
      console.error("Error:", error)
      setCharacters([])
    }
  }

  const handleSearchSimilar = async (species) => {
    try {
      const url = `https://rickandmortyapi.com/api/character/?species=${species}`
      const response = await fetch(url)
      const data = await response.json()
      
      if (data.results) {
        setCharacters(data.results)
      } else {
        setCharacters([])
      }
    } catch (error) {
      console.error("Error:", error)
      setCharacters([])
    }
  }

  const toggleFavorite = (character) => {
    const isFavorite = favorites.some(fav => fav.id === character.id)
    
    if (isFavorite) {
      // Quitar de favoritos
      setFavorites(favorites.filter(fav => fav.id !== character.id))
    } else {
      // Agregar a favoritos
      setFavorites([...favorites, character])
    }
  }

  return (
    <>
      <div>
        <input 
          placeholder='Buscar Personaje' 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>
          Buscar
        </button>
      </div>
      
      <CardList 
        characters={characters} 
        onSearchSimilar={handleSearchSimilar}
        onToggleFavorite={toggleFavorite}
      />
      
      <CardFavorites 
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onSearchSimilar={handleSearchSimilar}
      />
    </>
  )
}

export default App
