// HUOM: mokkidata on poistettu modelista
//import users from '../models/user-model.js';

import {
  findAllUsers,
  findUserById,
  findUserByUsername,
  addUser,
  updateUserById,
  deleteUserById,
} from '../models/user-model.js';


// TODO: lisää tietokantafunktiot user modeliin
// ja käytä niitä täällä

// TODO: refaktoroi tietokantafunktiolle
const getUsers = async (req, response) => {
  // ÄLÄ IKINÄ lähetä salasanoja HTTP-vastauksessa
  // (DB-versiossa haetaan jo valmiiksi ilman passwordia)
  const users = await findAllUsers();
  response.json(users);
};

// TODO: getUserById
const getUserById = async (req, res) => {
  const user = await findUserById(req.params.id);
  if (!user) return res.status(404).json({error: 'user not found'});
  res.json(user);
};

// TODO: putUserById
const putUserById = async (req, res) => {
  const {username, email} = req.body;
  if (!(username && email)) {
    return res.status(400).json({error: 'required fields missing'});
  }

  const affected = await updateUserById(req.params.id, {username, email});
  if (!affected) return res.status(404).json({error: 'user not found'});

  res.json({message: 'user updated'});
};

// TODO: deleteUserById
const deleteUser = async (req, res) => {
  const affected = await deleteUserById(req.params.id);
  if (!affected) return res.status(404).json({error: 'user not found'});
  res.json({message: 'user deleted'});
};

// Käyttäjän lisäys (rekisteröityminen)
// TODO: refaktoroi tietokantafunktiolle
const postUser = async (pyynto, vastaus) => {
  const newUser = pyynto.body;
  // Uusilla käyttäjillä pitää olla kaikki vaaditut ominaisuudet tai palautetaan virhe
  // itse koodattu erittäin yksinkertainen syötteen validointi
  if (!(newUser.username && newUser.password && newUser.email)) {
    return vastaus.status(400).json({error: 'required fields missing'});
  }

  // estä duplikaatti username (hyvä lisä DB-maailmassa)
  const existing = await findUserByUsername(newUser.username);
  if (existing) {
    return vastaus.status(409).json({error: 'username already exists'});
  }

  // HUOM: ÄLÄ ikinä loggaa käyttäjätietoja ensimmäisten pakollisten testien jälkeen!!! (tietosuoja)
  //console.log('registering new user', newUser);

  // mockin sijasta lisätään tietokantaan
  const newId = await addUser(newUser);

  vastaus.status(201).json({message: 'new user added', user_id: newId});
};


// Tietokantaversio valmis
const postLogin = async (req, res) => {
  const {username, password} = req.body;
  // haetaan käyttäjä-objekti käyttäjän nimen perusteella
  const user = await findUserByUsername(username);
  //console.log('postLogin user from db', user);
  if (user) {
    if (user.password === password) {
      delete user.password;
      return res.json({message: 'login ok', user: user});
    }
    return res.status(403).json({error: 'invalid password'});
  }
  res.status(404).json({error: 'user not found'});
};

export {getUsers, getUserById, putUserById, deleteUser, postUser, postLogin};
