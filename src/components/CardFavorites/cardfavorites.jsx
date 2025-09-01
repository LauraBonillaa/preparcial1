import Card from "../Card/card.jsx"

const CardFavorites = ({favorites, onToggleFavorite, onSearchSimilar}) =>{

return(
    <>
    <h1>Lista de favoritos</h1>
    {favorites.length === 0 ? (
      <p>No tienes personajes favoritos aún.</p>
    ) : (
      favorites.map((character) => (
        <Card 
          key={character.id} 
          character={character} 
          onSearchSimilar={onSearchSimilar}
          onToggleFavorite={onToggleFavorite}
          isFavorite={true}
        />
      ))
    )}
    </>
)

}

export default CardFavorites