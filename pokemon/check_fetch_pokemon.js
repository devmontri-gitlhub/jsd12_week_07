fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then(res => res.json())
  .then(data => {
    console.log("FULL DATA:", data);  
     })
  .catch(err => console.error(err));