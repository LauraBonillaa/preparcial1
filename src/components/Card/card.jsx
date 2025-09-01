const Card = ({character, onSearchSimilar, onToggleFavorite, isFavorite}) =>{

return(

<>
<img src={character.image} alt={character.name} style={{width: '200px', height: '200px', objectFit: 'cover'}}/>
<p>{character.name}</p>
<h1>{character.status}</h1>
<p>{character.species}</p>
<button onClick={() => onToggleFavorite(character)}>
  {isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
</button>
<button onClick={() => onSearchSimilar(character.species)}>
  Buscar similares ({character.species})
</button>

    </>
)

}

export default Card