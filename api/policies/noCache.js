module.exports = async function (req, res, proceed) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', 0);
  return proceed();
};
