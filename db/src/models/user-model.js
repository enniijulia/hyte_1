import promisePool from '../utils/database.js';

// GET /api/users
const findAllUsers = async () => {
  const sql = 'SELECT id, username, email FROM Users';
  const [rows] = await promisePool.execute(sql);
  return rows;
};

// GET /api/users/:id
const findUserById = async (id) => {
  const sql = 'SELECT id, username, email FROM Users WHERE id = ?';
  const [rows] = await promisePool.execute(sql, [id]);
  return rows[0];
};

// loginia ja duplikaattitarkistusta varten
const findUserByUsername = async (username) => {
  const sql = 'SELECT id, username, password, email FROM Users WHERE username = ?';
  const [rows] = await promisePool.execute(sql, [username]);
  return rows[0];
};

// POST /api/users
const addUser = async ({username, password, email}) => {
  const sql = 'INSERT INTO Users (username, password, email) VALUES (?, ?, ?)';
  const [result] = await promisePool.execute(sql, [username, password, email]);
  return result.insertId;
};

// PUT /api/users/:id
const updateUserById = async (id, {username, email}) => {
  const sql = 'UPDATE Users SET username = ?, email = ? WHERE id = ?';
  const [result] = await promisePool.execute(sql, [username, email, id]);
  return result.affectedRows; // 0 tai 1
};

// DELETE /api/users/:id
const deleteUserById = async (id) => {
  const sql = 'DELETE FROM Users WHERE id = ?';
  const [result] = await promisePool.execute(sql, [id]);
  return result.affectedRows; // 0 tai 1
};

export {
  findAllUsers,
  findUserById,
  findUserByUsername,
  addUser,
  updateUserById,
  deleteUserById,
};
