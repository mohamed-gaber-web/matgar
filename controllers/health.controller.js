const healthService = require('../services/health.service');

const check = (req, res) => {
  const result = healthService.getStatus();
  res.json(result);
};

module.exports = { check };
