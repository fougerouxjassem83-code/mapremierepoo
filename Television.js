/*************************************************************************************/
/* ICI JE VAIS CREER UNE CLASSE QUI S'APPELLE TELEVISION */
/*************************************************************************************/

class Television {
    /* voici les paramètres de ma construction */
    constructor(taille, couleur, poids, fabricant) {
        this.taille = taille;
        this.couleur = couleur;
        this.poids = poids;
        this.fabricant = fabricant;
    }

    /* ICI JE VAIS CREER DEUX METHODES POUR ALLUMER ET ETEINDRE LA TELEVISION */
    allumer() {
        console.log("la télévision est allumée");
    }

    eteindre() {
        console.log("la télévision est éteinte");
    }

    /*getpoids et getfabricant récupèrent les valeurs des propriétés */
    getpoids() {
        console.log("voici le poids : " + this.poids);
        return this.poids;
    }

    getfabricant() {
        console.log("voici le fabricant : " + this.fabricant);
        return this.fabricant;
    }
}

/* ICI JE VAIS CREER UNE INSTANCE DE MA CLASSE TELEVISION */
let tvjassem = new Television("55 pouces", "rouge", "10 kg", "Samsung");
tvjassem.allumer();
tvjassem.eteindre();

let tvrachid = new Television("65 pouces", "noir", "15 kg", "LG");
tvrachid.allumer();
tvrachid.eteindre();


/* ICI JE VAIS CREER UNE EXTENSION DE MA CLASSE TELEVISION QUI S'APPELLE ECRAN */
class Ecran extends Television {

    constructor(taille, couleur, poids, fabricant) {
        /* super() appelle le constructeur de la classe parente Television */
        super(taille, couleur, poids, fabricant);
        this.resolution = "4K";
        this.wifi = true;
        this
        this
    }

    /* ICI JE VAIS CREER LES METHODES DE MON EXTENSION */
    parler() {
        console.log("je suis un écran et je peux parler");
    }

    reconnaitreunevoix() {
        console.log("je suis un écran et je peux reconnaitre une voix");
    }

    reveiller() {
        console.log("je suis un écran et je peux me réveiller");
    }

    /*j'utilise la méthode get pour accéder aux propriétés de l'écran */
    gettaille() {
        console.log("voici la taille : " + this.taille);
        return this.taille;
    }

    getpoids() {
        console.log("voici le poids : " + this.poids);
        return this.poids;
    }

    getfabricant() {
        console.log("voici le fabricant : " + this.fabricant);
        return this.fabricant;
    }



}

/* ici je déclare les objets de ma classe Ecran */
let ecran1 = new Ecran("27 pouces", "noir", "5 kg", "LG");
ecran1.parler();
ecran1.reconnaitreunevoix();
ecran1.reveiller();

let ecran2 = new Ecran("32 pouces", "blanc", "7 kg", "Samsung");
ecran2.parler();
ecran2.reconnaitreunevoix();
ecran2.reveiller();
/***************************************************************************** */
/**************************************************************************** */