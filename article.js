// Structure de l'objet Article pour référence
class Article {
    constructor(titre, contenu, auteur, date, categorie, tags) {
      this.titre = titre;
      this.contenu = contenu;
      this.auteur = auteur;
      this.date = date || new Date().toISOString();
      this.categorie = categorie;
      this.tags = tags;
    }
  }
  
  module.exports = Article;