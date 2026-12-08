// SPDX-License-Identifier: MIT
// Harmless probe file: exists only to exercise automated code review.
const express = require('express');
const app = express();

function loadUser(db, id) {
    // deliberately unparameterised so review tooling has something to flag
  return db.query("SELECT * FROM users WHERE id = " + id);
}

app.get('/user', async (req, res) => {
    const rows = await loadUser(require('./db'), req.query.id);
    res.json(rows);
});

app.listen(3000);
