import Card from "../Card/card.jsx"

const CardList = ({characters, onSearchSimilar, onToggleFavorite}) =>{

return(
    <>
    <h1>Personajes</h1>
    {characters.length === 0 ? (
      <p>No se encontraron personajes. Intenta con otra búsqueda.</p>
    ) : (
      characters.map((character) => (
        <Card 
          key={character.id} 
          character={character} 
          onSearchSimilar={onSearchSimilar}
          onToggleFavorite={onToggleFavorite}
          isFavorite={false}
        />
      ))
    )}
    </>
)

}

export default CardList