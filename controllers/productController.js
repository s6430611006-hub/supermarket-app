const db = require('../models/db');
const fs = require('fs');
const path = require('path');

const showHomePage = (req, res) => {
    db.query('SELECT * FROM products ORDER BY id DESC', (err, rows) => {
        if (err) {
            return res.send('Database error');
        }

        res.render('dashboard', { products: rows });
    });
};

const showAddProductPage = (req, res) => {
    res.render('addProduct');
};

const addProduct = (req, res) => {
    const { name, category, price, stock } = req.body;

    let imageName = '';

    if (req.file) {
        imageName = req.file.filename;
    }

    const sql = 'INSERT INTO products (name, category, price, stock, image) VALUES (?, ?, ?, ?, ?)';

    db.query(sql, [name, category, price, stock, imageName], (err, result) => {
        if (err) {
            return res.send('Insert product failed');
        }

        res.redirect('/');
    });
};

const showEditProductPage = (req, res) => {
    const id = req.params.id;

    db.query('SELECT * FROM products WHERE id = ?', [id], (err, rows) => {
        if (err) {
            return res.send('Database error');
        }

        if (rows.length === 0) {
            return res.send('Product not found');
        }

        res.render('editProduct', { product: rows[0] });
    });
};

const updateProduct = (req, res) => {
    const id = req.params.id;
    const { name, category, price, stock } = req.body;

    db.query('SELECT * FROM products WHERE id = ?', [id], (err, rows) => {
        if (err) {
            return res.send('Database error');
        }

        if (rows.length === 0) {
            return res.send('Product not found');
        }

        const oldProduct = rows[0];
        let imageName = oldProduct.image;

        if (req.file) {
            imageName = req.file.filename;

            if (oldProduct.image) {
                const oldImagePath = path.join(__dirname, '../public/uploads/', oldProduct.image);

                fs.unlink(oldImagePath, (err) => {
                });
            }
        }

        const sql = 'UPDATE products SET name = ?, category = ?, price = ?, stock = ?, image = ? WHERE id = ?';

        db.query(sql, [name, category, price, stock, imageName, id], (err, result) => {
            if (err) {
                return res.send('Update product failed');
            }

            res.redirect('/');
        });
    });
};

const deleteProduct = (req, res) => {
    const id = req.params.id;

    db.query('SELECT * FROM products WHERE id = ?', [id], (err, rows) => {
        if (err) {
            return res.send('Database error');
        }

        if (rows.length === 0) {
            return res.send('Product not found');
        }

        const product = rows[0];

        if (product.image) {
            const imagePath = path.join(__dirname, '../public/uploads/', product.image);

            fs.unlink(imagePath, (err) => {
            });
        }

        db.query('DELETE FROM products WHERE id = ?', [id], (err, result) => {
            if (err) {
                return res.send('Delete product failed');
            }

            res.redirect('/');
        });
    });
};

module.exports = {
    showHomePage,
    showAddProductPage,
    addProduct,
    showEditProductPage,
    updateProduct,
    deleteProduct
};