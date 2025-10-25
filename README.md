# XLayer dPage

Censorship-resistant landing pages and dApp frontends on X Layer (OKX L2).

## Features

- 🚀 **Immutable Deployment**: Deploy landing pages as smart contracts on X Layer
- 📦 **IPFS Integration**: Decentralized content storage with on-chain hash management
- 💼 **OKX Wallet**: Seamless integration with OKX Wallet ecosystem
- ⚡ **Mini-dApps**: Embed interactive features (token claims, polls, NFT minting)
- 💰 **Low Cost**: Negligible gas fees with OKB on X Layer
- 🔒 **Censorship-Resistant**: 24/7 availability with no single point of failure

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Blockchain**: X Layer (Chain ID: 196)
- **Wallet**: Wagmi v2 + Viem
- **Styling**: Tailwind CSS
- **Storage**: IPFS
- **Gas Token**: OKB

## Getting Started

### Prerequisites

- Node.js 18+
- OKX Wallet or MetaMask
- OKB tokens for gas fees

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Configuration

1. Get a WalletConnect Project ID from [cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Update `.env.local` with your credentials
3. (Optional) Configure IPFS pinning service (Pinata, Filebase, etc.)

## X Layer Network Details

- **Chain ID**: 196
- **RPC**: https://rpc.xlayer.tech
- **Explorer**: https://www.okx.com/explorer/xlayer
- **Gas Token**: OKB (18 decimals)
- **TPS**: 5,000+
- **Finality**: ~2 seconds

## Usage

### Deploy a Landing Page

1. Connect your OKX Wallet
2. Upload your HTML/CSS/JS bundle
3. Files are uploaded to IPFS
4. Deploy smart contract with IPFS hash
5. Your page is now censorship-resistant!

### Embed Mini-dApps

Choose from pre-built interactive components:
- Token claim widgets
- Governance polls
- NFT minting previews

### Manage Deployments

View all your deployed pages at `/deploy` with:
- IPFS content hashes
- Transaction history
- Analytics and uptime stats
- Update capabilities

## Smart Contract Integration

The app uses X Layer smart contracts to:
- Store IPFS content hashes on-chain
- Manage page ownership and updates
- Enable mini-dApp interactions
- Provide immutable deployment records

## Cost Structure

- **Deployment**: ~0.001 OKB
- **Updates**: ~0.0005 OKB
- **Mini-dApp Interactions**: ~0.0001 OKB

All costs are significantly lower than Ethereum mainnet thanks to X Layer's optimizations.

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Resources

- [X Layer Documentation](https://docs.xlayer.tech)
- [OKX Wallet Docs](https://docs.okx.com/wallet/)
- [IPFS Documentation](https://docs.ipfs.tech/)
- [Wagmi Documentation](https://wagmi.sh)

## Support

For issues and questions:
- GitHub Issues
- X Layer Discord
- OKX Community

---

Built with ❤️ on X Layer (OKX L2)
