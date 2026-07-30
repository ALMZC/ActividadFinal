import express from "express";

const app = express();

app.get("/Labiales", (req, res) => {
  res.send("Aqui se mostraran los labiales");
});

app.listen(4000, () => {
    console.log("Escuchando al servidor")
})

