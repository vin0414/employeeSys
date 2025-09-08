/**
 * HomeController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  homepage: async function (req, res) {
    if (req.session.userId) {
      return res.redirect('/dashboard');
    }
    return res.view('pages/homepage', { title: 'My App' });
  },
  showDashboard: async function (req, res) {
    if (!req.session.userId) {
      return res.redirect('/');
    }
    try {
      const users = await Accounts.find();
      return res.view('pages/dashboard', {
        title: 'Welcome', users: users
      });
    }
    catch (err) {
      return res.serverError(err);
    }
  },
  viewProfile: async function (req, res) {
    if (!req.session.userId) {
      return res.redirect('/');
    }
    try {
      const token = req.params.id;
      const user = await Accounts.findOne({ token: token });
      if (!user) {
        return res.notFound('User not found');
      }
      return res.view('pages/profile', {
        title: 'Profile', user: user
      });
    } catch (err) {
      return res.serverError(err);
    }
  }
};

