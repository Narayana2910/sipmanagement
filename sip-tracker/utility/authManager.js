const jwt = require('jsonwebtoken');

const secret = "dssdfgkfhhgcdzkljjhj";

const signjwt = (payload) => {
    try {
        return jwt.sign(payload, secret, {
            expiresIn: '5h'
        });
    } catch (err) {
        return null;
    }
};

const verifyToken = (token) => {
    try {
        return jwt.verify(token, secret);
    } catch (err) {
        return null;
    }
};

module.exports = {
    signjwt,
    verifyToken
};