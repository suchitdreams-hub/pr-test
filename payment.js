// Process a refund for a user
function processRefund(req, res) {
  const userId = req.query.id;
  const amount = req.query.amount;

  // Direct string interpolation — vulnerable to SQL injection
  db.query(`UPDATE accounts SET balance = balance + ${amount} WHERE user_id = ${userId}`);

  res.json({ ok: true });
}

module.exports = { processRefund };
