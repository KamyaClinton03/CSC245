const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");

main();

async function main() {
   mongoose.connect("mongodb://localhost/friendsdb");

   app.use(express.json());
   app.use(express.urlencoded({ extended: true }));
   app.use(express.static("public"));
   app.use(cors());

   app.set("views", "views");
   app.set("view engine", "pug");

   const friendSchema = new mongoose.Schema({
      name: { type: String, required: true },
      latenessCount: { type: Number, required: true, default: 0 },
      totalMinutesLate: { type: Number, required: true, default: 0 }
   });

   const Friend = mongoose.model("Friend", friendSchema);

   // GET all
   app.get("/api/friends/", async function(req, res) {
      const friends = await Friend.find();
      res.send(friends);
   });

   // GET one
   app.get("/api/friends/:name", async function(req, res) {
      const name = req.params.name;
      try {
         const friend = await Friend.findOne({ name });
         if (friend) res.send(friend);
         else res.status(404).send({ error: 404, msg: "Friend not found" });
      } catch (err) {
         res.status(404).send({ error: 404, msg: "Friend not found" });
      }
  });
  

   // CREATE
   app.post("/api/friends", async function(req, res) {
      const friend = await Friend.create(req.body);
      res.send({ id: friend.name, friend });
   });

   // UPDATE
   app.put("/api/friends/:name", async function(req, res) {
      const name = req.params.name;
      const result = await Friend.findOneAndUpdate(
          { name: name },
          req.body,
          { new: true }
      );
      if (!result) {
          return res.status(404).send({ error: 404, msg: "Friend not found" });
      }
      res.send(result);
   });

   // DELETE
   app.delete("/api/friends/:name", async function(req, res) {
      const id = req.params.name;
      await Friend.deleteOne({ name: id });
      res.send({ msg: "Friend deleted", id });
   });

   // HOME PAGE
   app.get("/", async function(req, res) {
      const friends = await Friend.find();
      res.render("index", { friends });
   });

   app.listen(3000, () => console.log("Listening on 3000..."));
}

