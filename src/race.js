import { theplayers } from "./players.js";
import { getRandomLane } from "./lane.js";
import { rolling } from "./roll.js";

async function racer(p1, p2) {
    console.log(`A corrida entre ${p1.nome} e ${p2.nome} começou!`);
}

async function raceengine(p1, p2) {
    //Jogadores reconhecidos
    p1 = theplayers[0];
    p2 = theplayers[1];

    //A corrida possui 50 trechos ou blocos
    for(let i = 0; i < 50; i++) {
        console.log(`Trecho ${i+1}: `);

        //Bloco de corrida sorteado entre RETA, CURVA, PODER e ARRANCADA
        //1 - RETA
        //2 - CURVA
        //3 - PODER
        //4 - ARRANCADA
        //RETA: velocidade
        //CURVA: manobra
        //PODER: poder
        //ARRANCADA: aceleração

        let laneRace = await getRandomLane();
        let laneRaceText = "";

        if(laneRace === 1) {
            laneRaceText = "RETA";
        }
        if(laneRace === 2) {
            laneRaceText = "CURVA";
        }
        if(laneRace === 3) {
            laneRaceText = "PODER";
        }
        if(laneRace === 4) {
            laneRaceText = "ARRANCADA";
        }

        console.log(`Bloco de corrida: ${laneRaceText}`);   
            let rollP1 = await rolling();
            let rollP2 = await rolling();   

            if(laneRace === 1) 
            {
                p1.velocidade += rollP1;
                p2.velocidade += rollP2;
            }
            if(laneRace === 2) 
            {
                p1.manobra += rollP1;
                p2.manobra += rollP2;
            }
            if(laneRace === 3) 
            {
                p1.poder += rollP1;
                p2.poder += rollP2;
            }
            if(laneRace === 4) 
            {
                p1.aceleracao += rollP1;
                p2.aceleracao += rollP2;
            }
    }

    let resultadop1 = p1.velocidade + p1.manobra + p1.poder + p1.aceleracao;
    let resultadop2 = p2.velocidade + p2.manobra + p2.poder + p2.aceleracao;

    console.log(`Resultado de ${p1.nome}: ${resultadop1}`);
    console.log(`Resultado de ${p2.nome}: ${resultadop2}`);

    if(resultadop1 > resultadop2) {
        console.log(`${p1.nome} venceu a corrida!`);
    }   
    else if(resultadop2 > resultadop1) {
        console.log(`${p2.nome} venceu a corrida!`);
    }
}

export { racer, raceengine }; 