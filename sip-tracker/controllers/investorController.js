const {
    loginUser,
    getInvestor,
    getInvestorHoldings,
    getInvestorNetworth
} = require('../models/investorModel');

const { signjwt } = require('../utility/authManager');

const login = (req, res) => {

    const { email, password } = req.body;

    const user = loginUser(email, password);

    if (!user) {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }

    const token = signjwt({
        email: user.email,
        role: user.role
    });

    return res.json({
        message: "Login successful",
        token
    });
};

const getInvestorController = async (req, res) => {

    try {

        const investor = await getInvestor(
            req.params.investorId
        );

        if (!investor) {
            return res.status(404).json({
                message: "Investor not found"
            });
        }

        return res.json(investor);

    } catch (err) {

        return res.status(500).json({
            message: err.message
        });
    }
};

const getHoldingsController = async (req, res) => {

    try {

        const holdings =
            await getInvestorHoldings(
                req.params.investorId
            );

        return res.json(holdings);

    } catch (err) {

        return res.status(500).json({
            message: err.message
        });
    }
};

const getNetworthController = async (req, res) => {

    try {

        const networth =
            await getInvestorNetworth(
                req.params.investorId
            );

        return res.json(networth);

    } catch (err) {

        return res.status(500).json({
            message: err.message
        });
    }
};

module.exports = {
    login,
    getInvestorController,
    getHoldingsController,
    getNetworthController
};