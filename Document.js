/***************************************************************** */
/*JE DECLARE MA PREMIERE CLASSE DOCUMENTS
/*LE nom de la classe doit obligatoirement commencer par une majuscule
/**************************************************************** */

class Document {
    constructor(titre, auteur, nombreDePages) {
        this.titre = titre;
        this.auteur = auteur;   
        this.nombreDePages = nombreDePages;
    }

    description() {
        console.log("Titre : " + this.titre);
        console.log("Auteur : " + this.auteur);
        console.log("Nombre de pages : " + this.nombreDePages);
    }

    getAuteur() {
        console.log("voici l'Auteur : " + this.auteur);
        return this.auteur;
    }

    getTitre() { 
        console.log("voici le Titre : " + this.titre);
        return this.titre;
    }
}

let document1 = new Document("Bao va à Sada", "Abdallah-Moussa", 96);

document1.description();
document1.getAuteur();
document1.getTitre();

/***************************************************************** */
/*ICI JE VAIS CREER UNE EXTENSION DE MA CLASSE DOCUMENTS
/*JE VAIS APPELER CETTE SOUS CLASSE LIVRE
/*POUR CREER UNE EXTENSION DE MA CLASSE DOCUMENTS, JE VAIS UTILISER LE MOT CLE "EXTENDS"
/**************************************************************** */

class Livre extends Document {
    constructor(titre, auteur, nombreDePages, genre) {
        super(titre, auteur, nombreDePages);
        this.genre = genre;
    }
 
    convertirpdf() {
        console.log("je convertis le livre en format PDF");
    }

    /***************************************************************** */
    /*ICI ON VAS VOIR LA METHODES SETTER
    /*LE MOT CLE SETTER PERMET DE DEFINIR 
    UNE METHODE QUI VA PERMETTRE DE MODIFIER 
    LA VALEUR D'UNE PROPRIETE D'UN OBJET
    /***************************************************************** */

    setTitre(nouveauTitre) {
        console.log("je modifie le titre du livre " + this.titre + " en " + nouveauTitre);
        this.titre = nouveauTitre;
    }
            /*ici pour modifier l'auteur je dois mettre un  nouveau paramettre qui s'appelle */ 
    setAuteur(nouveauAuteur) {
        console.log("je modifie l'auteur du livre " + this.auteur + " en " + nouveauAuteur);
        /*ici je vais modifier ma propriété auteur de mon objet livre1*/
        this.auteur = nouveauAuteur;        
    }  
}

/*ICI JE VAIS CREER UNE INSTANCE DE MA CLASSE LIVRE
 ET JE VAIS APPELER LES METHODES DE CETTE CLASSE LIVRE ET 
 AUSSI LES METHODES DE LA CLASSE DOCUMENTS QUI SONT HERITEES PAR LA CLASSE LIVRE */
let livre1 = new Livre("Le Petit Prince", "Antoine de Saint-Exupéry", 96, "Conte");

livre1.getAuteur();
livre1.getTitre();
livre1.description();
livre1.convertirpdf();

/*ICI J'APPELLE LA METHODE SETTER POUR MODIFIER LE TITRE DU LIVRE1 ET 
ENSUITE J'APPELLE LA METHODE GETTER POUR AFFICHER LE NOUVEAU TITRE DU LIVRE1 */
livre1.setTitre("Le Petit Prince - Edition Speciale");
livre1.getTitre();

/*ICI J'APPELLE LA METHODE SETTER POUR MODIFIER L'AUTEUR DU LIVRE1 ET 
ENSUITE J'APPELLE LA METHODE GETTER POUR AFFICHER LE NOUVEL AUTEUR DU LIVRE1 */
livre1.setAuteur("Antoine de Saint-Exupéry - Edition Speciale");

/*ICI J'APPELLE LA METHODE SETTER POUR MODIFIER L'AUTEUR DU LIVRE1 ET*/
livre1.getAuteur();

