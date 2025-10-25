'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  DocumentTextIcon, 
  ClockIcon, 
  CheckCircleIcon,
  ArrowPathIcon 
} from '@heroicons/react/24/outline';

interface DeployedPage {
  id: string;
  name: string;
  ipfsCid: string;
  deployedAt: string;
  txHash: string;
  status: 'active' | 'updating';
}

export default function DeployPage() {
  const { address, isConnected } = useAccount();
  const [deployedPages] = useState<DeployedPage[]>([
    {
      id: '1',
      name: 'My DeFi Protocol',
      ipfsCid: 'QmX7Zd3qY9kL2mN4pR5sT6uV8wA1bC3dE4fG5hI6jK7lM8n',
      deployedAt: '2024-01-15T10:30:00Z',
      txHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
      status: 'active',
    },
    {
      id: '2',
      name: 'NFT Marketplace Landing',
      ipfsCid: 'QmY8Ae4rB9cK3mO5qS6tU7vW9xB2cD4eF5gH6iJ7kL8mN9o',
      deployedAt: '2024-01-14T15:45:00Z',
      txHash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      status: 'active',
    },
  ]);

  return (
    <div className="bg-black min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-12">
        <div className="mb-8">
          <h1 className="text-white text-4xl font-bold mb-4">My Deployed Pages</h1>
          <p className="text-gray-400 text-lg">
            Manage your censorship-resistant landing pages on X Layer
          </p>
        </div>

        {!isConnected ? (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-12 text-center">
            <DocumentTextIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-white text-xl mb-2">Connect Your Wallet</p>
            <p className="text-gray-400">Please connect your wallet to view your deployed pages</p>
          </div>
        ) : deployedPages.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-12 text-center">
            <DocumentTextIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-white text-xl mb-2">No Pages Deployed Yet</p>
            <p className="text-gray-400 mb-6">Deploy your first censorship-resistant landing page</p>
            <a
              href="/"
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Deploy Your First Page
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {deployedPages.map((page) => (
              <div
                key={page.id}
                className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-blue-500 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-white text-xl font-semibold">{page.name}</h3>
                      {page.status === 'active' ? (
                        <span className="bg-green-500 bg-opacity-20 text-green-500 px-3 py-1 rounded-lg text-sm font-semibold flex items-center">
                          <CheckCircleIcon className="w-4 h-4 mr-1" />
                          Active
                        </span>
                      ) : (
                        <span className="bg-blue-500 bg-opacity-20 text-blue-500 px-3 py-1 rounded-lg text-sm font-semibold flex items-center">
                          <ArrowPathIcon className="w-4 h-4 mr-1 animate-spin" />
                          Updating
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-gray-400 text-sm space-x-4">
                      <span className="flex items-center">
                        <ClockIcon className="w-4 h-4 mr-1" />
                        {new Date(page.deployedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <a
                      href={`https://ipfs.io/ipfs/${page.ipfsCid}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                    >
                      View Page
                    </a>
                    <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                      Update
                    </button>
                  </div>
                </div>

                <div className="bg-black border border-gray-800 rounded-lg p-4 space-y-3">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">IPFS CID:</p>
                    <p className="text-white font-mono text-sm break-all">{page.ipfsCid}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Transaction Hash:</p>
                    <a
                      href={`https://www.okx.com/explorer/xlayer/tx/${page.txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-400 font-mono text-sm break-all"
                    >
                      {page.txHash}
                    </a>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div className="bg-black border border-gray-800 rounded-lg p-3 text-center">
                    <p className="text-gray-400 text-xs mb-1">Total Views</p>
                    <p className="text-white font-bold text-lg">1,234</p>
                  </div>
                  <div className="bg-black border border-gray-800 rounded-lg p-3 text-center">
                    <p className="text-gray-400 text-xs mb-1">Unique Visitors</p>
                    <p className="text-white font-bold text-lg">856</p>
                  </div>
                  <div className="bg-black border border-gray-800 rounded-lg p-3 text-center">
                    <p className="text-gray-400 text-xs mb-1">Uptime</p>
                    <p className="text-green-500 font-bold text-lg">100%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 bg-gray-900 border border-gray-800 rounded-lg p-8">
          <h2 className="text-white text-2xl font-semibold mb-6">Quick Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-blue-500 text-4xl font-bold mb-2">{deployedPages.length}</div>
              <div className="text-gray-400">Total Pages</div>
            </div>
            <div className="text-center">
              <div className="text-green-500 text-4xl font-bold mb-2">100%</div>
              <div className="text-gray-400">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-blue-500 text-4xl font-bold mb-2">2,090</div>
              <div className="text-gray-400">Total Views</div>
            </div>
            <div className="text-center">
              <div className="text-green-500 text-4xl font-bold mb-2">0.002</div>
              <div className="text-gray-400">OKB Spent</div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
