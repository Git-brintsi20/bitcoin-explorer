# Bitcoin Blockchain Explorer

A lightweight, real-time Bitcoin testnet blockchain explorer built with Next.js 16, TypeScript, and TailwindCSS. This application provides an intuitive interface to explore Bitcoin blocks, transactions, mempool activity, and address information.

**🔗 Live Demo: [bitcoin-explorer-puce.vercel.app](https://bitcoin-explorer-puce.vercel.app/)**

![Bitcoin Explorer](https://img.shields.io/badge/Bitcoin-Explorer-orange?style=for-the-badge&logo=bitcoin)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)

## ✨ Features

### 🔷 Latest Blocks Display
- View the 10 most recent Bitcoin testnet blocks in real-time
- Auto-refresh every 60 seconds
- Display block height, hash, timestamp, transaction count, and size
- Beautiful card-based layout with loading skeletons
- Click any block to view detailed information

### 📦 Block Detail Page
- Complete block information including hash, merkle root, and previous block
- Technical details: difficulty, nonce, version, weight
- List of all transactions in the block (first 20 displayed)
- Clickable links to navigate between related blocks
- Copy-to-clipboard functionality for hashes

### 💸 Transaction Detail Page
- Full transaction information with status and confirmations
- Detailed input and output breakdown
- Script type identification (P2PKH, P2WPKH, etc.)
- Fee calculation and fee rate (sat/vByte)
- BTC value display for all inputs and outputs
- Links to related transactions and blocks

### 🌊 Mempool Monitor
- Real-time mempool statistics (transaction count, total size, fees)
- Fee distribution histogram using Chart.js
- Recent unconfirmed transactions (sortable by fee rate, time, or size)
- Fee recommendations for high, medium, and low priority
- Auto-refresh every 30 seconds
- Color-coded fee rates for easy identification

### 🔍 Address Lookup & UTXO Viewer
- Search any Bitcoin testnet address
- Display current balance, total received, and total sent
- QR code generation for easy address sharing
- Complete transaction history with incoming/outgoing indicators
- List all unspent transaction outputs (UTXOs)
- Confirmation status for each transaction and UTXO

## 🚀 Tech Stack

- **Frontend Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Charts:** Chart.js + react-chartjs-2
- **QR Codes:** qrcode.react
- **Date Formatting:** date-fns
- **API:** Blockstream.info REST API (no authentication required)
- **Deployment:** Vercel

## 📡 API Reference

This project uses the free Blockstream.info API for Bitcoin testnet data:

**Base URL:** `https://blockstream.info/testnet/api`

### Endpoints Used:
- `GET /blocks` - Latest blocks
- `GET /block/:hash` - Block details
- `GET /block/:hash/txs/:start_index` - Block transactions (paginated)
- `GET /tx/:txid` - Transaction details
- `GET /address/:address` - Address information
- `GET /address/:address/txs` - Address transactions
- `GET /address/:address/utxo` - Address unspent outputs
- `GET /mempool` - Mempool statistics
- `GET /mempool/recent` - Recent mempool transactions
- `GET /fee-estimates` - Fee recommendations

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/Git-brintsi20/bitcoin-explorer.git
   cd bitcoin-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and configure the build
5. Deploy! Your app will be live in seconds

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Git-brintsi20/bitcoin-explorer)

### Environment Variables
No environment variables are required! This app uses public APIs only.

## 📁 Project Structure

```
bitcoin-explorer/
├── app/
│   ├── address/           # Address lookup page
│   ├── api/              # API routes
│   │   ├── blocks/       # Blocks API endpoint
│   │   └── mempool/      # Mempool API endpoint
│   ├── block/            # Block detail pages
│   │   └── [blockHash]/
│   ├── mempool/          # Mempool monitor page
│   ├── tx/               # Transaction detail pages
│   │   └── [txid]/
│   ├── layout.tsx        # Root layout with navigation
│   ├── page.tsx          # Homepage with latest blocks
│   └── globals.css       # Global styles
├── components/
│   ├── CopyButton.tsx    # Copy-to-clipboard component
│   └── LatestBlocks.tsx  # Latest blocks component
├── lib/
│   ├── api.ts            # Blockstream API client
│   ├── types.ts          # TypeScript type definitions
│   └── utils.ts          # Utility functions
├── public/               # Static assets
├── package.json
├── tsconfig.json
├── postcss.config.mjs    # TailwindCSS 4 config
├── LICENSE
└── README.md
```

## 🎨 Features Breakdown

### Auto-Refresh
- Latest blocks: Every 60 seconds
- Mempool data: Every 30 seconds
- Ensures users always see up-to-date information

### Responsive Design
- Mobile-first approach with TailwindCSS
- Adapts seamlessly to all screen sizes
- Dark mode support (system preference detection)

### Performance Optimization
- Next.js App Router for optimal performance
- Efficient API caching strategies
- Loading skeletons for better UX
- Code splitting for faster page loads

## 🔮 Future Enhancements

- [ ] Global search functionality (search by block height, TXID, or address)
- [ ] Network statistics dashboard with charts
- [ ] Mining pool identification
- [ ] Historical charts (block size, fee rates over time)
- [ ] WebSocket integration for real-time updates
- [ ] Address watchlist feature
- [ ] Transaction broadcast functionality
- [ ] Mainnet support toggle
- [ ] Advanced mempool visualization (3D fee market)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Built by [Git-brintsi20](https://github.com/Git-brintsi20) during the Summer of Bitcoin program

## 🙏 Acknowledgments

- [Blockstream.info](https://blockstream.info) for providing the free API
- [Next.js](https://nextjs.org) team for an amazing framework
- [Bitcoin](https://bitcoin.org) community

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

**⭐ Star this repo if you find it useful!**
