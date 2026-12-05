export function validateProduct(product, products = []) {
  const errors = {};

  // Product Name
  if (!product.name.trim()) {
    errors.name = "Product name is required.";
  } else if (product.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  // SKU
  if (!product.sku.trim()) {
    errors.sku = "SKU is required.";
  } else {
    const duplicateSKU = products.some(
      (item) => item.sku?.toLowerCase() === product.sku.toLowerCase(),
    );

    if (duplicateSKU) {
      errors.sku = "This SKU already exists.";
    }
  }

  // Category
  if (!product.category) {
    errors.category = "Please select a category.";
  }

  // Price
  if (product.price === "" || !Number.isFinite(Number(product.price))) {
    errors.price = "Price is required.";
  } else if (Number(product.price) <= 0) {
    errors.price = "Price must be greater than 0.";
  }

  // Stock
  if (product.stock === "" || !Number.isInteger(Number(product.stock))) {
    errors.stock = "Stock must be a whole number.";
  } else if (Number(product.stock) < 0) {
    errors.stock = "Stock cannot be negative.";
  }

  // Low Stock Threshold
  if (
    product.lowStockThreshold === "" ||
    !Number.isInteger(Number(product.lowStockThreshold))
  ) {
    errors.lowStockThreshold = "Low stock limit is required.";
  } else if (Number(product.lowStockThreshold) < 0) {
    errors.lowStockThreshold = "Low stock limit cannot be negative.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
