## 1. Meaningful Prompts Used

1. Asked ChatGPT how to create, edit, and delete products using Vanilla JavaScript and LocalStorage.

2. Asked ChatGPT how to validate product information before saving it.

3. Asked ChatGPT how to implement product search, category filtering, and sorting functionality.

4. Asked ChatGPT how to implement inventory management, including Stock In and Stock Out features.

5. Asked ChatGPT how to prevent negative stock quantities and maintain stock adjustment history.

## 2. Examples of AI-Generated Code Used

I used ChatGPT to generate and understand code for different features of my StockFlow project.

1: Product Validation

```javascript
export function validateProduct(product, products = []) {
  const errors = {};

  if (!product.name.trim()) {
    errors.name = "Product name is required.";
  } else if (product.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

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

  if (!product.category) {
    errors.category = "Please select a category.";
  }

  if (product.price === "" || !Number.isFinite(Number(product.price))) {
    errors.price = "Price is required.";
  } else if (Number(product.price) <= 0) {
    errors.price = "Price must be greater than 0.";
  }

  if (product.stock === "" || !Number.isInteger(Number(product.stock))) {
    errors.stock = "Stock must be a whole number.";
  } else if (Number(product.stock) < 0) {
    errors.stock = "Stock cannot be negative.";
  }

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
```

2: Generate Unique Product ID

```javascript
function handleProductSubmit(event) {
  event.preventDefault();

  const product = getProductFormData(event.target);

  const products = JSON.parse(localStorage.getItem("products") || "[]");

  // Validate Product
  const validation = validateProduct(product, products);

  // Display Errors
  displayProductErrors(validation.errors);

  if (!validation.isValid) {
    return;
  }

  // Convert Values
  product.id = crypto.randomUUID();
  product.price = Number(product.price);
  product.stock = Number(product.stock);
  product.lowStockThreshold = Number(product.lowStockThreshold);

  // Save Product
  saveProduct(product);

  // Immediately update Products Page
  document.dispatchEvent(new Event("products-updated"));

  // Close Form and Show Success
  closeProductForm();
  showSuccessModal();
}
```

3: Save Products in LocalStorage

```javascript
function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));
}
```

4: Calculate Stock Status

```javascript
function getStockStatus(product) {
  const stock = Number(product.stock) || 0;
  const threshold = Number(product.lowStockThreshold ?? 5);

  if (stock <= 0) {
    return {
      label: "Out of Stock",
      className: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
    };
  }

  if (stock <= threshold) {
    return {
      label: "Low Stock",
      className:
        "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    };
  }

  return {
    label: "In Stock",
    className:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  };
}
```

5: Prevent Negative Stock

```javascript
const previousStock = Number(product.stock) || 0;

const newStock =
  type === "IN" ? previousStock + quantity : previousStock - quantity;

// Prevent negative stock
if (newStock < 0) {
  alert("Insufficient stock available.");
  return;
}

// Update product stock
product.stock = newStock;
```

## 3. Modifications Made to AI-Generated Code

I modified and customized the AI-generated code to meet the requirements of my StockFlow project.

1. **Project Structure:** Modified the generated code to match my project folder structure and used ES6 import/export modules.

2. **Product Validation:** Improved product validation by adding duplicate SKU checking, minimum name length, and proper price and stock validation.

3. **Unique Product ID:** Used `crypto.randomUUID()` to generate unique IDs for new products and added ID generation for older products without IDs.

4. **Inventory Management:** Added stock validation to prevent negative stock quantities and implemented stock adjustment history.

5. **UI Customization:** Customized the generated HTML and Tailwind CSS to match my project design and added error and success messages.

## 4. How I Tested the Generated Code

I tested the AI-assisted code manually in the browser to check whether the features worked correctly.

1. **Product Management:** Tested adding, editing, and deleting products.
2. **Product Validation:** Tested empty fields, duplicate SKUs, invalid prices, and negative stock values.
3. **Product Search and Filtering:** Tested searching products, filtering by category, and sorting by price and stock.
4. **Inventory Management:** Tested Stock In, Stock Out, and updating low-stock thresholds.
5. **Negative Stock Prevention:** Tried to reduce stock below zero to ensure the system prevented invalid stock quantities.
6. **Stock History:** Checked whether inventory adjustments were recorded with the correct quantity, previous stock, new stock, and date.
7. **LocalStorage:** Refreshed the browser to verify that product and inventory data remained saved.

## 5. An Incorrect AI Suggestion and How I Handled It

During development, I identified an issue in the initial AI-generated inventory stock-out logic.

1. **Incorrect AI Suggestion:** The initial logic did not properly check whether sufficient stock was available before decreasing the quantity.

2. **Problem:** This could allow the product stock to become negative.

3. **How I Handled It:** I modified the logic by adding a stock validation check before updating the product quantity.

4. **Result:** The system now prevents stock from going below zero and displays an insufficient stock message when the requested quantity exceeds the available stock.
