export const canCreateUser = (req, res, next) => {
  const { role, canManageUsers } = req.user;

  if (role === "admin") {
    return next(); // admin a toujours le droit
  }

  if (role === "gestionnaire" && canManageUsers) {
    return next(); // gestionnaire autorisé
  }

  return res.status(403).json({ message: "Vous n'avez pas l'autorisation pour créer un utilisateur" });
};
