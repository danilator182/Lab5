const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 1. GET ALL PRODUCTS
router.get('/getProducts', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM Produit");
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la récupération des produits", details: err.message });
    }
});

// 2. GET SINGLE PRODUCT
router.get('/getProduct/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query("SELECT * FROM Produit WHERE id = ?", [id]);
        if (rows.length > 0) {
            res.status(200).json({ message: "produit(s) trouvé(s)", data: rows[0] });
        } else {
            res.status(200).json({ message: "Aucun produit trouvé", data: {} });
        }
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la recherche du produit" });
    }
});

// 3. CREATE PRODUCT
router.post('/createProduct', async (req, res) => {
    const { description, image, prix, details } = req.body;
    try {
        const querySql = "INSERT INTO Produit (description, image, prix, details) VALUES (?, ?, ?, ?)";
        await db.query(querySql, [description, image, prix, details]);
        res.status(201).send("Produit ajouté");
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de l'ajout du produit" });
    }
});

// 4. UPDATE PRODUCT
router.put('/updateProduct/:id', async (req, res) => {
    const { id } = req.params;
    const { description, image, prix, details } = req.body;
    try {
        const querySql = "UPDATE Produit SET description = ?, image = ?, prix = ?, details = ? WHERE id = ?";
        await db.query(querySql, [description, image, prix, details, id]);
        res.status(200).send("Produit modifié");
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la modification du produit" });
    }
});

// 5. DELETE PRODUCT
router.delete('/deleteProduct/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query("DELETE FROM Produit WHERE id = ?", [id]);
        res.status(200).send("Produit supprimé");
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la suppression du produit" });
    }
});

module.exports = router;