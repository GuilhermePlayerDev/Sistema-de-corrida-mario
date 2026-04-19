import { theplayers } from "./players.js";
import { racer, raceengine } from "./race.js";

// Cada jogador tem 4 atributos: 
// velocidade, aceleração, manobra e poder. Cada atributo tem um valor de 1 a 4. 
// O jogador começa a corrida com 0 pontos. A corrida é composta por 50 blocos de corrida. 
// Em cada bloco de corrida, um atributo é sorte.
// O valor do atributo sorteado é somado a um valor de 1 a 6, que é sorteado para cada jogador.
// O jogador que tiver a maior pontuação ao final dos 50 blocos de corrida é o vencedor.

//Jogadores: Mario, Luigi, Bowser, Peach, Yoshi e Donkey Kong. 
//Pode trocar os jogadores alterando o índice abaixo.
const player_1 = theplayers[0]; 
const player_2 = theplayers[1]; 

console.log("Teste");
await racer(player_1, player_2);
await raceengine(player_1, player_2);

