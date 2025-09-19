const Model = require('../model.js');

class User extends Model {
    static tableName = 'users';
    static uniqueFields = ['login', 'email'];

    constructor({ id = null, login = null, password = null, full_name = null, email = null, status = 'user' } = {}) {
        super({ id, login, password, full_name, email, status });
    }
}

module.exports = User;
