export function requireNonEmptyString(field) {
  return (req, res, next) => {
    const val = req.body?.[field];
    if (typeof val !== 'string' || val.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: `Field "${field}" is required and must be a non-empty string.`
      });
    }
    next();
  };
}
