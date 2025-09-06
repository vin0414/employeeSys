/**
 * AuthController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */
const validator = require('validator');
const bcrypt = require('bcrypt');
module.exports = {
  login: async function (req, res) {
    let { email, password } = req.body;

    // Sanitize: trim and escape inputs
    email = validator.trim(email || '');
    email = validator.escape(email);
    password = validator.trim(password || '');

    const errors = [];
    let strengthScore = 0;

    // Basic presence check
    if (validator.isEmpty(email) || validator.isEmpty(password)) {
      errors.push('Email address and password are required.');
    } else {
      // Email format
      if (!validator.isEmail(email)) {
        errors.push('Please enter a valid email address.');
      }

      // Password rules
      if (!validator.isLength(password, { min: 8 })) {
        errors.push('Password must be at least 8 characters long.');
      } else {
        // Strength scoring
        if (/[a-z]/.test(password)) strengthScore++; // lowercase
        else errors.push('Password must include at least one lowercase letter.');

        if (/[A-Z]/.test(password)) strengthScore++; // uppercase
        else errors.push('Password must include at least one uppercase letter.');

        if (/[0-9]/.test(password)) strengthScore++; // digit
        else errors.push('Password must include at least one number.');

        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strengthScore++; // special char
        else errors.push('Password must include at least one special character.');

        if (validator.contains(password.toLowerCase(), 'password')) {
          errors.push('Password should not contain the word "password".');
        }
      }
    }

    if (errors.length > 0) {
      return res.view('pages/homepage', { errors, email: email, title: 'My App' });
    }

    // Find user
    const user = await Accounts.findOne({ email });
    if (!user) {
      errors.push('No account found with that email address.');
      return res.view('pages/homepage', { errors, email: email, title: 'My App' });
    }

    // Compare password (assuming passwords are hashed)
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      errors.push('Incorrect password. Please try again.');
      return res.view('pages/homepage', { errors, email: email, title: 'My App' });
    }

    req.session.userId = user.account_id;
    req.session.userEmail = user.email;
    req.session.userName = user.fullname;
    return res.redirect('/dashboard');
  },

  logout: function (req, res) {
    req.session.userId = null;
    return res.redirect('/');
  }

};

