const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const productController = require('../controllers/productController');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

router.get('/', productController.showHomePage);
router.get('/add-product', productController.showAddProductPage);
router.post('/add-product', upload.single('image'), productController.addProduct);

router.get('/edit-product/:id', productController.showEditProductPage);
router.post('/edit-product/:id', upload.single('image'), productController.updateProduct);

router.get('/delete-product/:id', productController.deleteProduct);

module.exports = router;