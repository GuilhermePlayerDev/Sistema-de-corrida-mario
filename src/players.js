class Player {
    constructor(nome, velocidade, aceleracao, manobra, poder) {
        this.nome = nome;
        this.velocidade = velocidade;
        this.aceleracao = aceleracao;
        this.manobra = manobra;
        this.poder = poder;
        }
}
const theplayers = [
    new Player("Mario", 4, 3, 1, 2),
    new Player("Luigi", 4, 2, 2, 1),
    new Player("Bowser", 2, 3, 4, 2),
    new Player("Peach", 2, 4, 3, 2),
    new Player("Yoshi", 3, 2, 3, 1),
    new Player("Donkey Kong", 2, 2, 4, 4),
]

export {theplayers};