import {IProduct} from '~/models/mapper/product';

export const objToQueryString = (obj: any) => {
  const keyValuePairs = [];
  for (const key in obj) {
    keyValuePairs.push(
      encodeURIComponent(key) + '=' + encodeURIComponent(obj[key]),
    );
  }
  return keyValuePairs.join('&');
};

export const getHtmlTemplete = (products: IProduct[]) => {
  return `
  <!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Product List PDF</title>
<style>
  body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    color: #333;
  }
  .pdf-header {
    background-color: #4CAF50;
    color: #fff;
    padding: 10px 0;
    text-align: center;
    font-size: 24px;
    font-weight: bold;
  }
  .container {
    padding: 20px;
  }
  .product-item {
    border-bottom: 1px solid #ddd;
    padding: 15px 0;
    display: flex;
    align-items: center;
  }
  .product-item:last-child {
    border-bottom: none;
  }
  .product-img {
    width: 100px;
    height: 100px;
    object-fit: cover;
    margin-right: 20px;
    border-radius: 5px;
  }
  .product-details {
    flex: 1;
  }
  .product-name {
    font-size: 20px;
    font-weight: bold;
    margin: 0 0 5px;
  }
  .product-description {
    font-size: 14px;
    margin: 0 0 10px;
  }
  .product-time {
    font-size: 12px;
    color: #777;
  }
</style>
</head>
<body>

<!-- Header -->
<div>
  Product List
</div>

<!-- Product List Container -->
<div class="container">
<p> Product List</p>
  <!-- Repeat this block for each product -->
  ${products
    .map(
      product => `
      <div class="product-item">
        <img src="${product.images[0]}" alt="Product Image" class="product-img">
        <div class="product-details">
          <p class="product-name">${product.name}</p>
          <p class="product-description">${product.ingredientString}</p>
          <p class="product-time">Added: ${product.searchedAt}</p>
        </div>
      </div>
    `,
    )
    .join('')}
  <!-- End of product block -->
</div>

</body>
</html>
  `;
};
