// api/policies/isLoggedIn.js
module.exports = async function (req, res, proceed) {
  if (req.session.userId) {
    return proceed(); // User is authenticated
  }

  req.session.flash = { error: 'You must be logged in to access that page.' };

  return res.redirect('/');
};
