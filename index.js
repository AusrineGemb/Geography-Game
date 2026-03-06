import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import env from "dotenv";

env.config();
const app = express();
const port = process.env.MAINPORT;


let number = 0;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

const db = new pg.Pool({
  user: process.env.NAME,
  host: process.env.HOST,
  database: process.env.DATABASE,
  password: process.env.PASSWORD,
  port: process.env.PORT,
});



app.get("/", (req, res) => {
  res.render("mainPage.ejs");
});


app.get('/:item', async (req, res) => {
  
  const link = req.params.item;
 
  const result = await db.query(`SELECT * FROM ${link}`);
console.log(result.rows[0]);



const randomNumber = Math.floor(Math.random() * result.rows.length);
const randomCountry = result.rows[randomNumber]?.country;
const randomCapital = result.rows[randomNumber]?.capital;


   res.render("secondPage.ejs", {
    title: link,
    country: randomCountry,
    capital: randomCapital,
    score: number
   });
  
});

 

app.post("/:item", (req, res) => {
  
  console.log(req.body.userAnswer);

  if (req.body.correctCountry.trim().toLowerCase() === req.body.userAnswer.trim().toLowerCase()) {
    number++;
    res.redirect(`/${req.params.item}`);
  } else {
    
    res.render("gameOver.ejs", {
      score: number
    })

    number = 0;
  }
  
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});