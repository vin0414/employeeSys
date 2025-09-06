module.exports = async function (req, res, proceed) {
  // Check if user session exists (adjust based on your session/auth setup)
  if (req.session.userId) {
    // User is logged in, redirect or block access to login page
    return res.redirect('/dashboard');
  }
  // Not logged in, allow access
  return proceed();
};
