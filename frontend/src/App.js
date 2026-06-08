import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPokemonList();
  }, []);

  const fetchPokemonList = async () => {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20"
      );

      const data = await response.json();

      setPokemonList(data.results);
    } catch (err) {
      setError("Failed to load Pokemon list");
    }
  };

  const fetchPokemonDetails = async (name) => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name}`
      );

      const data = await response.json();

      setSelectedPokemon(data);
    } catch (err) {
      setError("Failed to load Pokemon details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="sidebar">
        <h2>Pokemon List</h2>

        <ul>
          {pokemonList.map((pokemon) => (
            <li
              key={pokemon.name}
              onClick={() => fetchPokemonDetails(pokemon.name)}
            >
              {pokemon.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="details">
        {loading && <p>Loading...</p>}

        {error && <p>{error}</p>}

        {selectedPokemon && (
          <>
            <h2>
              {selectedPokemon.name} (ID: {selectedPokemon.id})
            </h2>

            <img
              src={selectedPokemon.sprites.front_default}
              alt={selectedPokemon.name}
            />

            <h3>Types</h3>
            <ul>
              {selectedPokemon.types.map((type) => (
                <li key={type.type.name}>{type.type.name}</li>
              ))}
            </ul>

            <h3>Abilities</h3>
            <ul>
              {selectedPokemon.abilities.map((ability) => (
                <li key={ability.ability.name}>
                  {ability.ability.name}
                </li>
              ))}
            </ul>

            <h3>Stats</h3>
            <ul>
              {selectedPokemon.stats.map((stat) => (
                <li key={stat.stat.name}>
                  {stat.stat.name}: {stat.base_stat}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
