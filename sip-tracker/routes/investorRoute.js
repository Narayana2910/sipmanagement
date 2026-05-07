const express = require('express');

const router = express.Router();

const { verifyToken } =
require('../utility/authManager');

const {
    getInvestorController,
    getHoldingsController,
    getNetworthController,
    login
} = require('../controllers/investorController');

const authMiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Token required"
        });
    }

    const token = authHeader.split(' ')[1];

    const tk = verifyToken(token);

    if (!tk) {
        return res.status(401).json({
            message: "Authorization failed"
        });
    }

    req.user = tk;

    next();
};

router.post('/login', login);

router.get('/:investorId',
    //authMiddleware,
    getInvestorController
);

router.get('/:investorId/holdings',
    //authMiddleware,
    getHoldingsController
);

router.get('/:investorId/networth',
    authMiddleware,
    getNetworthController
);

module.exports = router;