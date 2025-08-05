//to parse the data from the csv file
function parseCSV(data) {
  const lines = data.trim().split('\n');
  const headers = lines[0].split(',');

  return lines.slice(1).map(line => {
    const values = line.split(',');
    return {
      ProductName: values[0],
      Price: parseFloat(values[1]),
      Category: values[2],
      InStock: values[3].toLowerCase() === 'true',
    };
  });
}
//once parsed, the filtered will be replaced by these variables
function filterProducts(products, minPrice) {
  return products.filter(p => p.InStock && p.Price > minPrice);
}


//once filtered, the products variable will be grouped
function groupByCategory(products) {
  return products.reduce((acc, product) => {
    acc[product.Category] = (acc[product.Category] || 0) + 1;
    return acc;
  }, {});
}

//once filtered, the products variable will be sorted as well
function sortByPrice(products) {
  return [...products].sort((a, b) => b.Price - a.Price);
}

//return all data to index.js
module.exports = { parseCSV, filterProducts, groupByCategory, sortByPrice };
