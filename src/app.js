const express = require("express");

const noteModel = require("./models/note.models");
const app = express();
app.use(express.json());

app.post("/notes", async (req, res) => {
  const { title, description } = req.body;

  const note = await noteModel.create({ title, description });
  res.status(201).json({
    message: "Notes successfully created",
    note,
  });
});


app.get("/getNotes",async(req,res)=>{
    const getNotes = await noteModel.find();
    res.status(200).json({
    message: "Notes Fetched successfully",
    getNotes,
  });

})

module.exports = app;
