const { db } = require('../utility/dbManager');

// GET SIP BY ID
const getSipById = (sipId) => {
    return new Promise((resolve, reject) => {
        db.get(
            `SELECT * FROM sips WHERE sip_id = ?`,
            [sipId],
            (err, row) => {
                if (err) reject(err);
                else resolve(row);
            }
        );
    });
};


// PROCESS SIP
const processSip = (sipId) => {
    return new Promise((resolve, reject) => {

        db.serialize(() => {

            db.run("BEGIN TRANSACTION");

            db.get(
                `SELECT * FROM sips WHERE sip_id = ?`,
                [sipId],
                (err, sip) => {

                    if (err || !sip) {
                        db.run("ROLLBACK");
                        return reject(err || new Error("SIP not found"));
                    }

                    db.get(
                        `SELECT * FROM mutual_funds WHERE fund_id = ?`,
                        [sip.fund_id],
                        (err, fund) => {

                            if (err || !fund) {
                                db.run("ROLLBACK");
                                return reject(err || new Error("Fund not found"));
                            }

                            const units = sip.sip_amount / fund.latest_nav;
                            const transactionId = Date.now();

                            db.run(
                                `INSERT INTO transactions (
                                    transaction_id,
                                    sip_id,
                                    investor_id,
                                    fund_id,
                                    amount,
                                    nav_at_purchase,
                                    units_allocated,
                                    transaction_date,
                                    transaction_type,
                                    status
                                ) VALUES (?, ?, ?, ?, ?, ?, ?, DATE('now'), 'SIP', 'SUCCESS')`,
                                [
                                    transactionId,
                                    sip.id,
                                    sip.investor_id,
                                    sip.fund_id,
                                    sip.sip_amount,
                                    fund.latest_nav,
                                    units
                                ],
                                function (err) {

                                    if (err) {
                                        db.run("ROLLBACK");
                                        return reject(err);
                                    }

                                    db.run("COMMIT", (commitErr) => {

                                        if (commitErr) {
                                            db.run("ROLLBACK");
                                            return reject(commitErr);
                                        }

                                        resolve({
                                            transaction_id: transactionId,
                                            sip_id: sip.id,
                                            amount: sip.sip_amount,
                                            nav: fund.latest_nav,
                                            units
                                        });

                                    });

                                }
                            );

                        }
                    );

                }
            );

        });

    });
};


// GET SIP TRANSACTIONS
const getSipTransactions = (sipId) => {
    return new Promise((resolve, reject) => {

        db.all(
            `SELECT 
                t.transaction_id,
                mf.fund_name,
                t.amount,
                t.nav_at_purchase,
                t.units_allocated,
                t.transaction_date,
                t.status
             FROM transactions t
             JOIN mutual_funds mf ON t.fund_id = mf.fund_id
             WHERE t.sip_id = ?`,
            [sipId],
            (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            }
        );

    });
};

module.exports = {
    getSipById,
    processSip,
    getSipTransactions
};