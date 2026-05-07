const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database(
    'D:/sqllite/SIP',
    (error) => {
        if (error) {
            console.log(error.message);
        } else {
            console.log("Successfully connected to DB");
        }
    }
);

module.exports = { db };