/**
 * Accounts.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */
const bcrypt = require('bcrypt');
const crypto = require('crypto');
module.exports = {
  attributes: {
    account_id: { type: 'number', autoIncrement: true },
    email: { type: 'string', unique: true },
    password: { type: 'string', protect: true },
    fullname: { type: 'string' },
    status: { type: 'number' },
    token: { type: 'string' },
  },
  primaryKey: 'account_id',
  beforeCreate: async function (accounts, proceed) {
    try {
      const hashed = await bcrypt.hash(accounts.password, 10);
      accounts.password = hashed;
      accounts.token = crypto.randomBytes(32).toString('hex');
      return proceed();
    } catch (err) {
      return proceed(err);
    }
  }
};

