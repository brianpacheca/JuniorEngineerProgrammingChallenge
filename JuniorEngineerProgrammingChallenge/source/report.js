
// to generate a report with the filtered data for products in stock
function generateReport(filtered, grouped, topSorted) {
  console.log(" Products In Stock & Price > Threshold:");
  console.table(filtered);
  
  // to generate data for products by category, how many of them
  console.log("\n Products by Category:");
  for (const [cat, count] of Object.entries(grouped)) {
    console.log(`- ${cat}: ${count}`);
  }
  
  //to generate the expensive products
  console.log("\n Top Expensive Products:");
  console.table(topSorted);
}

module.exports = { generateReport };
