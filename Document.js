/***************************************************************** */
/*JE DECLARE MA PREMIERE CLASSE DOCUMENTS
/*LE nom de la classe doit obligatoirement commencer par une majuscule
/**************************************************************** */

class Document {
    constructor(titre, auteur, nombreDePages) {
        this.titre = titre;     /*voici mes propriétés qui sont définies avec les valeur dans mon constructeur */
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

// ICI j'ai créer une instance de 
// la classe Document, c'est à dire un objet qui va 
// posséder les propriétés et les méthodes de la classe Document
let document1 = new Document("Bao va à Sada", "Abdallah-Moussa", 96);

// ICI J'APPEL MES METHODES QUE J'AI DEFINI DANS MA CLASSE DOCUMENT
document1.description();
document1.getAuteur();
document1.getTitre();

/***************************************************************** */
/*ICI JE VAIS CREER UNE EXTENSION DE MA CLASSE DOCUMENTS, C'EST A DIRE
 UNE SOUS CLASSE QUI VA HERITER DES PROPRIETES ET DES METHODES DE LA CLASSE DOCUMENTS
/*JE VAIS APPELER CETTE SOUS CLASSE LIVRE
/*POUR CREER UNE EXTENSION DE MA CLASSE DOCUMENTS, JE VAIS UTILISER LE MOT CLE "EXTENDS"
/**************************************************************** */


class Livre extends Document {
    constructor(titre, auteur, nombreDePages, genre) {
        super(titre, auteur, nombreDePages); /*le mot clé super permet d'appeler le constructeur de la classe parente (Document) pour initialiser les propriétés héritées*/
        this.genre = genre; /*ici j'ajoute une nouvelle propriété qui est spécifique à la classe Livre*/
    }                   
}

// ICI J'AI CREE UNE INSTANCE DE LA CLASSE LIVRE, C'EST A DIRE UN OBJET QUI VA POSSEDER LES PROPRIETES ET LES METHODES DE LA CLASSE LIVRE ET DE LA CLASSE DOCUMENT
let livre1 = new Livre("Le Petit Prince", "Antoine de Saint-Exupéry", 96, "Conte");
/*ICI J'APPEL MES METHODES QUE J'AI DEFINI DANS MA CLASSE DOCUMENT, CAR LA CLASSE LIVRE HERITE DE LA CLASSE DOCUMENT*/
livre1.getAuteur();
livre1.getTitre();
livre1.description();

