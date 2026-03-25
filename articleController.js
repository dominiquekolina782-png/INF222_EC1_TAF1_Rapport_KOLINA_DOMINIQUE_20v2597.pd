const db = require('../database/db');

exports.createArticle = (req, res) => {
    const { titre, contenu, auteur, date, categorie, tags } = req.body;
    if (!titre || !auteur) return res.status(400).json({ error: "Titre et auteur obligatoires" }); // [cite: 101, 102]

    const sql = `INSERT INTO articles (titre, contenu, auteur, date, categorie, tags) VALUES (?, ?, ?, ?, ?, ?)`;
    db.run(sql, [titre, contenu, auteur, date, categorie, tags], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id: this.lastID, message: "Article créé avec succès" }); // [cite: 48, 102]
    });
};

exports.getAllArticles = (req, res) => {
    const { categorie, query } = req.query;
    let sql = `SELECT * FROM articles`;
    let params = [];

    if (categorie) {
        sql += ` WHERE categorie = ?`;
        params.push(categorie);
    } else if (query) { // Recherche [cite: 88, 89]
        sql += ` WHERE titre LIKE ? OR contenu LIKE ?`;
        params.push(`%${query}%`, `%${query}%`);
    }

    db.all(sql, params, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ articles: rows }); // [cite: 54, 91]
    });
};

exports.getArticleById = (req, res) => {
    db.get(`SELECT * FROM articles WHERE id = ?`, [req.params.id], (err, row) => {
        if (!row) return res.status(404).json({ error: "Article non trouvé" }); // [cite: 102]
        res.status(200).json(row);
    });
};

exports.updateArticle = (req, res) => {
    const { titre, contenu, categorie, tags } = req.body;
    const sql = `UPDATE articles SET titre = ?, contenu = ?, categorie = ?, tags = ? WHERE id = ?`;
    db.run(sql, [titre, contenu, categorie, tags, req.params.id], function(err) {
        if (this.changes === 0) return res.status(404).json({ error: "Article non trouvé" });
        res.status(200).json({ message: "Article mis à jour" }); // [cite: 61]
    });
};

exports.deleteArticle = (req, res) => {
    db.run(`DELETE FROM articles WHERE id = ?`, [req.params.id], function(err) {
        if (this.changes === 0) return res.status(404).json({ error: "Article non trouvé" });
        res.status(200).json({ message: "Article supprimé" }); // [cite: 86]
    });
};