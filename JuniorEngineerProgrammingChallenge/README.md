# 🛒 Product Processor

A Node.js program that processes a CSV file of product listings.

## Features
- Filters in-stock products above a price threshold
- Groups products by category
- Displays top N most expensive products
- Outputs a console report

## How to Run

### 1. Install Node.js
Download from [https://nodejs.org/]

### 2. Clone the repo and run:
```bash
node src/index.js
```

### 3. Clone the repo and run: (Optional, If you want to generate a report to a text file)
```bash
node src/index.js > output/summary.txt
```


## Sample CSV
ProductName,Price,Category,InStock
Laptop,1500,Electronics,true
Keyboard,50,Electronics,true
Coffee Mug,12,Home,false
Chair,80,Furniture,true
Monitor,220,Electronics,true

