class hero {
    constructor(nome, idade, tipo){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo

    }
        atacar(){
            let ataque
            if(this.tipo === "Mago"){
                ataque = "Magia"

            }
            else if (this.tipo === "Guerreiro"){
                ataque = "espada"    
            }
            else if (this.tipo === "Monge"){
                ataque = "artes marciais"
            }
            else if (this.tipo === "Ninja"){
                ataque = "shuriken"
            }
        console.log(`O Personagem ${this.nome} de idade ${this.idade} da classe ${this.tipo} atacou usando ${ataque}`)
}

}
let heroi1 = new hero ("Jess", 200, "Mago")
let heroi2 = new hero ("Garen", 88, "Guerreiro")
let heroi3 = new hero ("Buda", 999, "Monge")
let heroi4 = new hero ("Shadow", 19, "Ninja")

heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()
