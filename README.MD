# CSV to Website Generator 🚀

A Node.js script that automatically generates multiple React websites from a single CSV file. Each row in the CSV creates a separate, fully functional React application.

## 📋 Project Overview

This tool reads website data from a `websites.csv` file and generates individual React applications for each entry. Each generated website includes:

- **Hero Section**: Dynamic heading with spintax support (randomly selects words)
- **Contact Section**: Phone number and address from CSV data

## 🎯 Features

- ✅ Generate multiple React apps from one CSV file
- ✅ Automatic spintax processing for dynamic content
- ✅ CSV data replacement in templates
- ✅ Individual build folders for each website
- ✅ Ready-to-deploy React applications

## 📁 Project Structure

```bash
csv-multi-website-generator/
├── websites.csv # Input data file
├── generate-websites.js # Main generator script
├── template/
│ ├── src/
│ │ ├── app
│ │ ├── components
│ │ ├── data.json
│ │ └── others
│ ├── public/
│ └── package.json
├── build/ # Generated websites output
│ ├── foodexpress.com/
│ ├── techhubbd.com/
│ └── bookbazaar.com/
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Sakibahmed2/csv-multi-website-generator
   cd csv-multi-website-generator
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Prepare your CSV file**

   Create or edit `websites.csv` with your website data:

   ```csv
   domain,title,description,phone,address
   foodexpress.com,Food Express,Delicious meals delivered fast,01712345678,"House 12, Road 5, Banani, Dhaka"
   techhubbd.com,Tech Hub BD,Your trusted tech partner,01898765432,"Level 4, Block B, Dhanmondi, Dhaka"
   bookbazaar.com,Book Bazaar,Buy and sell books online,01911223344,"Shop 22, New Market, Chittagong"
   ```

### Running the Generator

```bash
npm start
```

This command will:

1. Read all entries from `websites.csv`
2. Process the template for each entry
3. Replace placeholders with actual data
4. Generate separate React apps in the `/build` folder

## 📝 CSV Format

Each row in `websites.csv` represents one website:

| Column        | Description          | Example                         |
| ------------- | -------------------- | ------------------------------- |
| `domain`      | Website domain name  | foodexpress.com                 |
| `title`       | Website title        | Food Express                    |
| `description` | Brief description    | Delicious meals delivered fast  |
| `phone`       | Contact phone number | 01712345678                     |
| `address`     | Physical address     | House 12, Road 5, Banani, Dhaka |

## 📧 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Made with ❤️ for easy website generation**
