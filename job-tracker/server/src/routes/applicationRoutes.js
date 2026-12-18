const router = require('express').Router();
const ctrl = require('../controllers/applicationController');

// '/stats' must be declared before '/:id' or it would be read as an id.
router.get('/stats', ctrl.stats);
router.route('/').get(ctrl.list).post(ctrl.create);
router.route('/:id').get(ctrl.getOne).put(ctrl.update).delete(ctrl.remove);

module.exports = router;
