const auth = (role) => {
  return (req, res, next) => {
    // TEMP: bypass auth, just log role
    console.log("Auth check for role:", role);

    // Later we will add JWT + real role check
    next();
  };
};

module.exports = auth;
