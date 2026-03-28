const getStatus = () => {
  return {
    status: 'ok',
    message: 'API is running',
    timestamp: new Date().toISOString(),
  };
};

module.exports = { getStatus };
