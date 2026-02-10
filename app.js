//criar variáveis

//let batata = 'batata'
// console.log(batata)

// batata = "chips"
// console.log(batata)

// console.log("Olá Mundo!")

// let numero1 =10
// let numero2 =20
// // let numero3 = '10'
// // console.log(numero1, numero2)
// // console.log(numero1+numero2)
// // console.log(numero1+numero3)

// // let nome = 'Júpiter'
// // console.log('Bem vindo, '+nome)

// console.log(numero1-numero2) //subtração
// console.log(numero1*numero2) //multiplicação
// console.log(numero1/numero2) //divisão
// console.log(numero1+numero2) //soma
// console.log(numero1**numero2) //potência

// let var_texto= "tem que ter aspas simples ou dupla"
// let var_interiro= 98 //Number
// let var_int2= 98.2 //Number float
// let var_boleana= true //pode ser false tb
// let var_indefinido //não definido um valor para a variável
// let var_nulo= null 

// let lista= [var_texto,var_int2,var_boleana,var_indefinido,var_nulo] //Array
// console.log(lista)  

// let ListaDeFrutas= [undefined,'Maça','Abacaxi', 'Manga','Limão','Abóbora', 'Morango','Abacata', 'Graviola', 'Tangerina', 'Atemóia']
// console.log('A fruta favorita do João é '+ListaDeFrutas[10])
// console.log(ListaDeFrutas[9])

// let carros= [
//   "Gol",
//   "Uno",
//   "Palio",
//   "Celta",
//   "Onix",
//   "HB20",
//   "Ka",
//   "Fiesta",
//   "Focus",
//   "Corolla",
//   "Civic",
//   "City",
//   "Fit",
//   "Sentra",
//   "Versa",
//   "March",
//   "Cruze",
//   "Astra",
//   "Vectra",
//   "Tracker",
//   "Renegade",
//   "Compass",
//   "Toro",
//   "Strada",
//   "Saveiro",
//   "Hilux",
//   "Ranger",
//   "S10",
//   "Amarok",
//   "Frontier",
//   "Ecosport",
//   "T-Cross",
//   "Nivus",
//   "Taos",
//   "Creta",
//   "Duster",
//   "Kwid",
//   "Sandero",
//   "Logan",
//   "Captur",
//   "BMW Série 3",
//   "Audi A3",
//   "Mercedes Classe C",
//   "Volvo XC60",
//   "Porsche 911",
//   "Mustang",
//   "Camaro",
//   "Charger",
//   "Tesla Model 3"
// ]
// let carroFavorito= carros[10]
// let carroProblematico= carros[33]
// let carroFuturista= carros[22]
// console.log('Meu carro favorito é '+carroFavorito)
// console.log('O carro que sempre dá problema é '+ carroProblematico)
// console.log('O carro do futuro é '+carroFuturista)
// console.log(" ");

// console.log(`Meu carro favorito é o ${carroFavorito}.\nO carro que sempre dá problema é o ${carroProblematico}\nO carro do futuro é o ${carros[22]}`)

//Objeto
let usuario = {
    id: 1,
    nome: "Chiquinho",
    sobrenome: "Silva",
    email: "chiquinho@gmail.com",
    idade: 19,
    cpf: "123.456.789-01",
    isActive: true
}
console.log(usuario);
console.log(`O usuário de email ${usuario.email} está cadastrado na plataforma`);
console.log(`Usuário de nome ${usuario.nome} ${usuario.sobrenome}, CPF: ${usuario.cpf} tem ${usuario.idade} anos.`);

let usuarios = [
    {
        id: 1,
        nome: "Chiquinho",
        sobrenome: "Silva",
        email: "chiquinho@gmail.com",
        idade: 19,
        cpf: "123.456.789-01",
        isActive: true
    }
    {
        id: 2,
        nome: "Maria",
        sobrenome: "Silva",
        email: "mariasilava@gmail.com",
        idade: 15,
        cpf: "223.456.789-01",
        isActive: true
    }
]

console.log(usuarios[0].nome);
usuarios.map((usuario))
