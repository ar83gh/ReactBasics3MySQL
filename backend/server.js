//1. importy (expres, cors, mysql)
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

//2. definicja app jako funkcji express()
const app = express();

//3. definicja tego co będzie używał express (cors, json)
app.use(cors());
app.use(express.json());

//4. definicja połączenia do bazy (jeszcze się nie łączymy na tym etapie)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Qazxsw1234%',
    database: "klienci",
    port: 3306
})

//5. łączymy się do bazy (i jeśli nieudane to err)
db.connect((err)=>{
    if(err){
        console.log(err);
    }else{
        console.log('Connected to db!');
    }
})

//6. test mysql poprzez wykonanie jednego zapytania (ponieważ połączenie do bazy może być ok, ale zapytania mogą nie działać)
db.query("SELECT 1", (err2) => {
    if (err2) {
        console.log("❌ Baza działa, ale query nie:", err2.message);
    } else {
        console.log("✅ MySQL działa poprawnie!");
    }
});

//7. właściwe zapytania

//7.1 zapytanie typu POST (insert danych)
//składnia: app.post('URL link', (req,res) => {wykonywane ...}
app.post('/opinie', (req, res) => {

    //7.2 destrukturyzacja konieczna, inaczej nie działa
    const {osoba, email, opinia} = req.body;

    //7.3 query zapisane do pliku
    const sql = "INSERT INTO opinie (osoba, email, opinia) VALUES (?,?,?)";

    //7.4 wykonanie zapytania w formie db.query(sql..) albo db.query("treść zapytania sql" ...),
    //[wartości przekazywane do sql], obsługa (błąd, rezultat) => {wykonywane...}
    db.query(sql, [osoba, email, opinia], (err,result) => {
        console.log("ERR:", err);   // error do konsoli
        console.log("RESULT:", result); //result do konsoli

        //7.5 BARDZO WAŻNE - to są dane wysyłane do React
        if(err){
            return res.status(500).send("Błąd serwera");    //jeśli błąd serwera, react dostaje komunikat 500
        }

        return res.status(200).send({   //jeśli ok, to react dostaje komunikat 200 i dodatkowe info
            message: "Opinia dodana",
            insertId: result.insertId,
        })
    })
})

//WARUNEK PODSTAWOWOY (definiujemy razem z krokiem 1)
//nasłuch serwera na porcie 3000
app.listen(3000, () => {
    console.error("Server started on port 3000");

})