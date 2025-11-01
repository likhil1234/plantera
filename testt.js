const bcrypt = require('bcryptjs');

const plainPassword = 'sai1234';
const hash = '$2a$12$tww5O.gSQJcsOzXp/h0AaO5rK3.ZlCydvfZ3bgUGIlzj5fEqZpQdm';

bcrypt.compare(plainPassword, hash).then(match => {
  console.log('Match?', match);
});
