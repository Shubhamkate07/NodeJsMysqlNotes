export const getDashboard = (req, res) => {
  res.json({
    msg: `✅ Welcome Admin: You have access to the protected dashboard.`,
    user: req.user, // includes decoded JWT info like { username, role }
  });
};
