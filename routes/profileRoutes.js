const express = require('express');
const controller = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');

const router = express.Router();

router.param('id', (req, res, next, id) => {
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
    return res.status(400).json({ error: 'Invalid profile ID' });
  }
  req.profileId = Number(id);
  next();
});

router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', validateProfile, controller.create);
router.put('/:id', validateProfile, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
