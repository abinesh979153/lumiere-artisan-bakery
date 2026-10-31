export const validateProduct = (req, res, next) => {
  const { name, category, price, description, image } = req.body;

  if (!name || name.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Product name is required.' });
  }

  if (!category || category.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Category is required.' });
  }

  if (price === undefined || isNaN(Number(price)) || Number(price) <= 0) {
    return res.status(400).json({ success: false, message: 'A valid positive price is required.' });
  }

  if (!description || description.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Short description is required.' });
  }

  if (!image || image.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Product image URL is required.' });
  }

  next();
};
