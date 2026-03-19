const express = require("express");
const app = express();
const port = 3333;

const sqlite3 = require('sqlite3').verbose();
let db = new sqlite3.Database(__dirname + "/mydb.db");

app.use(express.static(__dirname));

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/" + "index.html");
});

app.get("/N2N", (req, res) => {
    db.serialize(() => {
        db.run(`CREATE TABLE groups (
            group_id INTEGER PRIMARY KEY,
            name TEXT NOT NULL
        )`)
        db.run(`INSERT INTO groups
        VALUES
        (1, "famiglia"),
        (2, "amici"),
        (3, "lavoro")`)

    });

app.get("/N2N", (req, res) => {
    db.serialize(() => {
        db.run(`CREATE TABLE groups (
            codice_fiscale TEXT PRIMARY KEY,
            name TEXT NOT NULL
            surname TEXT NOT NULL
        )`)
        db.run(`INSERT INTO groups
        VALUES
        ("abc", "enrico", "grillo"),
        ("cde", "marco", "deluca"),
        ("efg", "dario", "gitto")

        }`)

        db.run(`CREATE TABLE contacts_groups (
            codice_fiscale TEXT,
            group_id INTEGER
            PRIMARY KEY (codice_fiscale, group_id )
            FOREIGN KEY (codice_fiscale)
            REFERENCES contacts(codice_fiscale)
            FOREIGN KEY (group_id)
            REFERENCES groups(group_id)

        )`)

        db.run(`INSERT INTO groups
        VALUES
        ("abc", 2),
        ("cde", 3),
        ("efg", 3)


    });
    res.status(200).send();
})

app.delete("/N2N", (req, res) => {
    db.serialize(() => {
        db.run(`DROP TABLE groups`)
    });
    res.status(200).send();
})

app.get("/12N", (req, res) => {

})