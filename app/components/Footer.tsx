'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-semibold mb-4">XLayer dPage</h3>
            <p className="text-gray-400 text-sm">
              Censorship-resistant landing pages and dApp frontends on X Layer.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://docs.xlayer.tech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 text-sm">
                  X Layer Docs
                </a>
              </li>
              <li>
                <a href="https://www.okx.com/explorer/xlayer" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 text-sm">
                  Block Explorer
                </a>
              </li>
              <li>
                <a href="https://docs.ipfs.tech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 text-sm">
                  IPFS Documentation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Network</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">Chain ID: <span className="text-white">196</span></li>
              <li className="text-gray-400">Gas Token: <span className="text-white">OKB</span></li>
              <li className="text-gray-400">TPS: <span className="text-green-500">5,000+</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://www.okx.com/web3" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 text-sm">
                  OKX Wallet
                </a>
              </li>
              <li>
                <a href="https://www.okx.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 text-sm">
                  OKX Exchange
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 XLayer dPage. Built on X Layer (OKX L2).
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://rpc.xlayer.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 text-sm"
              >
                RPC Endpoint
              </a>
              <span className="text-gray-700">|</span>
              <a
                href="https://www.okx.com/explorer/xlayer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 text-sm"
              >
                Explorer
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
