/**
 * Controller function for the health check endpoint.
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 */
const checkHealth = (req, res) => {
  try {
    res.status(200).json({
      status: 'success',
      message: 'API is healthy and running!',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'An internal server error occurred.',
    });
  }
};

module.exports = {
  checkHealth,
};