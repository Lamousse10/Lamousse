// let maVar = "La valeur" //valeur qui change

// const maConst = "Autre Valeur"//Ne changera jamais

// //STRUCTURES CONDITIONNELLES
// //if (condition et condition ou (condition et condition))
// if (maVar == "titi"){
//     console.log("toto");
// } else if(maVar == "laValeur"){
//     console.log("On est bon"); 
// } else {
//     console.log("Tant pis");
// }

// switch (maVar) {
//     case "titi":
//         console.log("c'est ok");
//         break;
//     case "laValeur":
//         console.log("On est bon");
//         break;
//     default:
//         console.log("Tant pis");
//         break;
// }

// let age = 22
// if (age > 16 && age <18){
//     console.log("Pas encore majeur");
// } else if (age >= 18 && age < 30){
//     console.log("C'est bon t'es majeur");
// }
// //boucles
// for (let i= 0; i < 100 ; i = i + 2){
//     console.log("Nombres pair : " + i);
// }
// age = 25
// let prenom = "Nanek"
// let nom = "bzMVXL"
// console.log("Bonjour je m'appelle " + prenom + " " + nom + " et j'ai " + age + " ans");
// console.log(`Bonjour je m'appelle ${prenom} ${nom} et j'ai ${age} ans`);

// //amorcage
// let i = 1
// while (i <100){
//     console.log(`Nombres impair : ${i}`);
//     //Modification de la condition
//     i = i + 2
//     //i += 2 -> équivalent à la ligne au dessus
// }
// let valeur = "huhu"

// while(valeur != "haha"){
//     console.log("La valeur est différente");
//     valeur = "haha"
// }
// // DRY = Don't Repeat Yourself

// //Fonctions
// console.log("Bonjour Kenan");
// console.log("Bonjour Louis");
// console.log("Bonjour MVXL");
// console.log("Bonjour Mathieu");

// function DireBonjour(prenom){
//     console.log(`Bonjour ${prenom}`);
// }

// DireBonjour("Kenan")
// DireBonjour("Louis")
// DireBonjour("MVXL")
// DireBonjour("Mathieu")

// //Fonctions fléchées
// const sayHello = (prenom) => {
//     console.log(`Bonjour ${prenom}`);
// }

// document.addEventListener("DOMContentLoaded", () => {
    //classes
    const monPremierArticle = `
    <article>
            <h2>TITRE</h2>
            <div>
                <div>
                    <ul>
                    </ul>
                </div>
                <a href="#">Lien</a>
            </div>
        </article>
    `
    console.log("Script start")
    document.querySelector("body > section:nth-child(2)").insertAdjacentHTML("afterbegin", monPremierArticle)
    console.log("Article inserted")


    //beforebegin avant que l'élément commence
    //afterbegin après que l'élément commence
    //beforeend avant que l'élément se termine
    //afterend après que l'élément se termine

    const h1 = document.querySelector("h1")
    console.log("h1 found", h1)
    let count = 0
    const title = h1.textContent
    h1.addEventListener("click", () => {
        count++
        h1.textContent = `${title} ${count}`
    })

    //ternaire = if else condensé
    //qui à pour objectif d'attribuer une valeur à une variable
    //variable = (condition) ? valeur si vrai : valeur si faux
    // const age = 22
    // const information = age >= 18 ? "Majeur" : "Mineur"

    // JSON : JavaScript Object Notation stocker des données de manière structurée
    //on peux stocker sur le navigateur grâce au localStorage (bdd locale) espace de stockage persistent à stocker sur la machine de l'utilisateur. On ne peux le stocker que sous forme de chaîne de caractère (string) 
    //clé : valeur

    //localStorage.setItem("clé", valeur au format STRING)
    localStorage.setItem("prenom", "Kenan")
    const prenom = localStorage.getItem("prenom")
    console.log("le prénom est " + prenom)

    const person = {
        prenom : "Kenan",
        nom : "MVXL",
        age : 22
    }

    const strPerson = JSON.stringify(person) //transforme un objet en string

    localStorage.setItem('person',strPerson)

    const parsePerson = JSON.parse(localStorage.getItem('person'))//récupère la string


    const fruits = ["pommita", "poirito", "bananita" , "myrtilla"]
    const ul = document.querySelector("ul")
    console.log("ul found", ul)
    fruits.forEach((el) => {
        ul.insertAdjacentHTML("afterbegin", `<li>${el}</li>`)
    })

    const buttons = document.querySelectorAll("button")
    console.log("Buttons found", buttons.length)
    buttons.forEach((button) => {
        button.addEventListener("click", (el) => {
            const id = el.target.dataset.id
            const autre = el.target.dataset.autre
            console.log("Clicked", id, autre)
            const p = document.querySelector("body > section:nth-child(3) > div > p")
            console.log("P found", p)
            p.textContent = `vous avez cliqué sur le bouton ${id} et ${autre}`
        })
    })
