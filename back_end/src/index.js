import express from 'express';
const hostname = '127.0.0.1';
const app = express();
const port = 3000;


//dummy mock data (nollautuu aina, kun sovelluksen käynnistää uudelleen)
const items = [
    { "id": 1, "name": "Omena" },
    { "id": 2, "name": "Appelsiini" },
    {"id": 3, "name": "Banaani"}
];

//parsitaan json data pyynnöstä ja lisätään request-objektiin
app.use(express.json());

//api root
app.get('/', (req, res) => {
  res.send('Welcome to my REST API!');
});

//get all items
app.get('/items', (req, res) => {
    res.json(items);
});

//Get item based on id
app.get('/items/:id', (req, res) => {
    console.log('getting item id:', req.params.id);
    const itemFound = items.find(item => item.id == req.params.id);
    if (itemFound) {
      res.json(itemFound);
    } else {
        res.status(404).json({message: 'item not found'});
    }
});

//put item
app.put('/items/:id', (req, res) => {
    const item = items.find(i => i.id == req.params.id);

    if (!item) {
        return res.status(404).json({ message: 'item not found' });
    }

    item.name = req.body.name;
    res.json(item);
});

//delete item
app.delete('/items/:id', (req, res) => {
    const index = items.findIndex(i => i.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: 'item not found' });
    }

    const deleted = items.splice(index, 1);
    res.json(deleted[0]);
});



//add new item
app.post('/items', (req, res) => {
  const newItem = {
    id: items.length ? items[items.length - 1].id + 1 : 1,
    name: req.body.name
  };
    //console.log('add item request body', req.body)
    //TODO: lisää id listaaan lisättämälle objektille
    items.push(newItem);
    res.status(201).json(newItem);
});

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
