const express = require('express');
const path = require('path');

// TODO: Import your controllers from ./controllers/petControllers.js
const { createPet, listPets, getPet, updatePet, deletePet } = require('./controllers/petControllers');

const app = express();
const pathToFrontend = path.join(__dirname, '../frontend');

////////////////////////
// Middleware
////////////////////////

const logRoutes = (req, res, next) => {
    const time = (new Date()).toLocaleString();
    console.log(`${req.method}: ${req.originalUrl} - ${time}`);
    next();
};

// TODO: Create a logRoutes middleware function that logs the method and
// originalUrl of every incoming request, along with the current time.
app.use(logRoutes);

// TODO: Add the express.json() middleware to parse JSON request bodies.
app.use(express.json());

// TODO: Serve the frontend/ folder as static assets using express.static()
app.use(express.static(pathToFrontend));

/////////////////////
// Endpoints
/////////////////////

app.get('/api/pets', listPets);
app.get('/api/pets/:id', getPet);
app.post('/api/pets', createPet);
app.patch('/api/pets/:id', updatePet);
app.delete('/api/pets/:id', deletePet);

// TODO: Define RESTful endpoints for managing pets.


const port = 8080;
app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));
