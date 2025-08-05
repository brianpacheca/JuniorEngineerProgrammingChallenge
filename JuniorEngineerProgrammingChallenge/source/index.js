const fs = require('fs');
const path = require('path');
const { parseCSV, filterProducts, groupByCategory, sortByPrice } = require('./utils'); // To categorize the parsed file
const { generateReport } = require('./report'); //To generate the report, refer to this file.

//Get the file from this folder
const filePath = path.join(__dirname, '../data/products.csv');

function main() {
  //Variables to get the minimum price and the top expensive products
  const minPrice = Number(process.argv[2]) || 100;
  const topN = Number(process.argv[3]) || 5;

  try {


    const data = fs.readFileSync(filePath, 'utf8');
    const products = parseCSV(data); //get the parsed data from utils file

    const filtered = filterProducts(products, minPrice); // filter the parsed data from utils file
    const grouped = groupByCategory(products); // group the filtered data
    const sorted = sortByPrice(products).slice(0, topN); // sort the filtered data

    generateReport(filtered, grouped, sorted); // to generate report

  } catch (error) {
    console.error(" Error processing file:", error.message); // if there's an error in reading the file.
  }
}

main();
