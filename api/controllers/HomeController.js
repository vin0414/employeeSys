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
    return res.view('pages/dashboard', {
      title: 'Welcome',
    });
  }
};

