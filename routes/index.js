const express = require('express');
const fs = require('fs');
const router = express.Router();
const contactController = require('../controllers/contactController');
const contacts = require('../contacts.json')


router.get('/', contactController.getAllContacts);
router.get('/add', contactController.addContactForm);
router.get('/edit/:id', contactController.editContactForm);
router.get('/json', (req, res) => {
    try {
        const contacts = JSON.parse(fs.readFileSync('./contacts.json', 'utf8'));
        res.json(contacts);
    } catch (err) {
        res.status(500).json({ error: 'JSON read error' });
    }
});

router.post('/add', contactController.addContact);
router.post('/edit/:id', contactController.editContact);
router.post('/delete/:id', contactController.deleteContact);

module.exports = router;
