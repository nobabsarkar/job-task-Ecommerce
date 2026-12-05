export function validateProduct(
  product,
  products = [],
  currentProductId = null,
) {
  const errors = {};

  // Product name validation
  if (!product.name.trim()) {
    errors.name = "Product name is required.";
  } else if (product.name.trim().length < 2) {
    errors.name = "Product name must be at least 2 characters.";
  }

  // SKU validation
  if (!product.sku.trim()) {
    errors.sku = "SKU is required.";
  } else {
    const duplicateSKU = products.some(
      (item) =>
        item.sku.toLowerCase() === product.sku.trim().toLowerCase() &&
        item.id !== currentProductId,
    );

    if (duplicateSKU) {
      errors.sku = "This SKU already exists.";
    }
  }

  // Category validation
  if (!product.category.trim()) {
    errors.category = "Please select a category.";
  }

  // Price validation
  if (product.price === "" || !Number.isFinite(Number(product.price))) {
    errors.price = "Please enter a valid price.";
  } else if (Number(product.price) <= 0) {
    errors.price = "Price must be greater than 0.";
  }

  // Stock validation
  if (product.stock === "" || !Number.isInteger(Number(product.stock))) {
    errors.stock = "Stock must be a valid whole number.";
  } else if (Number(product.stock) < 0) {
    errors.stock = "Stock cannot be negative.";
  }

  // Low stock threshold validation
  if (
    product.lowStockThreshold === "" ||
    !Number.isInteger(Number(product.lowStockThreshold))
  ) {
    errors.lowStockThreshold = "Low stock limit must be a whole number.";
  } else if (Number(product.lowStockThreshold) < 0) {
    errors.lowStockThreshold = "Low stock limit cannot be negative.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
