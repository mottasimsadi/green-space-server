const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.ghae8jt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const tipsCollection = client.db("gardenDB").collection("gardenTips");

    // Get all garden tips with public status availability
    app.get("/tips", async (req, res) => {
      const { status } = req.query;
      const query = status ? { availability: status } : {};
      const result = await tipsCollection.find(query).toArray();
      res.send(result);
    });

    // GET tip by ID
    app.get("/tips/:id", async (req, res) => {
      const id = req.params.id;
      const result = await tipsCollection.findOne({ _id: new ObjectId(id) });
      res.send(result);
    });

    // PATCH tip like
    app.patch("/tips/:id/like", async (req, res) => {
      const id = req.params.id;
      const result = await tipsCollection.updateOne(
        { _id: new ObjectId(id) },
        { $inc: { totalLiked: 1 } }
      );
      res.send(result);
    });

    // POST a new tip
    app.post("/tips", async (req, res) => {
      const newTip = req.body;
      const result = await tipsCollection.insertOne(newTip);
      res.send(result);
    });

    // Get tips by user email
    app.get("/tips/user/:email", async (req, res) => {
      const email = req.params.email;
      const result = await tipsCollection
        .find({ authorEmail: email })
        .toArray();
      res.send(result);
    });

    // Update a tip by ID
    app.patch("/tips/:id", async (req, res) => {
      const id = req.params.id;
      const updatedTip = req.body;
      const result = await tipsCollection.updateOne(
        { _id: new ObjectId(id) },
        { $set: updatedTip }
      );
      res.send(result);
    });

    // Delete a tip by ID
    app.delete("/tips/:id", async (req, res) => {
      const id = req.params.id;
      const result = await tipsCollection.deleteOne({ _id: new ObjectId(id) });
      res.send(result);
    });

    // Get top 6 most liked public tips
    app.get("/tips/trending", async (req, res) => {
      try {
        const result = await tipsCollection
          .find({ availability: "Public" })
          .sort({ totalLiked: -1 })
          .limit(6)
          .toArray();
        res.send(result);
      } catch (err) {
        res.status(500).send({ message: "Failed to load trending tips." });
      }
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Green Space is getting greener.");
});

app.listen(port, () => {
  console.log(`Green Space server is running on port: ${port}`);
});
