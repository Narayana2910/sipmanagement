const {
    getSipById,
    processSip,
    getSipTransactions
} = require('../models/sipmodel');

const getSipController = async (req, res) => {
    try {
        const sip = await getSipById(req.params.sipId);

        if (!sip) {
            return res.status(404).json({ message: "SIP not found" });
        }

        res.json(sip);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const processSipController = async (req, res) => {
    try {
        const result = await processSip(req.params.sipId);

        res.json({
            message: "SIP processed successfully",
            transaction: result
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getSipTransactionsController = async (req, res) => {
    try {
        const transactions = await getSipTransactions(req.params.sipId);
        res.json(transactions);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    getSipController,
    processSipController,
    getSipTransactionsController
};