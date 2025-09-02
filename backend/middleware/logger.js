const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(
    `${timestamp} - ${req.method} ${req.originalUrl} - IP: ${req.ip}`
  );
  next();
};

export default logger;
