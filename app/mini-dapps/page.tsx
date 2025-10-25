'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  SparklesIcon, 
  GiftIcon, 
  ChartBarIcon,
  PhotoIcon,
  CheckCircleIcon,
  ArrowPathIcon 
} from '@heroicons/react/24/outline';

export default function MiniDappsPage() {
  const { isConnected } = useAccount();
  const [selectedDapp, setSelectedDapp] = useState<string | null>(null);
  const { data: hash, writeContract, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const miniDapps = [
    {
      id: 'token-claim',
      name: 'Token Claim Widget',
      description: 'Allow users to claim tokens directly from your landing page',
      icon: GiftIcon,
      color: 'text-green-500',
      bgColor: 'bg-green-500',
    },
    {
      id: 'governance-poll',
      name: 'Governance Poll',
      description: 'Embed on-chain voting and governance polls',
      icon: ChartBarIcon,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
    },
    {
      id: 'nft-mint',
      name: 'NFT Mint Preview',
      description: 'Showcase and mint NFTs directly on your page',
      icon: PhotoIcon,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
    },
  ];

  const handleClaim = () => {
    const mockContractAddress = '0x1234567890123456789012345678901234567890';
    
    writeContract({
      address: mockContractAddress as `0x${string}`,
      abi: [
        {
          name: 'claimTokens',
          type: 'function',
          stateMutability: 'nonpayable',
          inputs: [],
          outputs: []
        }
      ],
      functionName: 'claimTokens',
    });
  };

  return (
    <div className="bg-black min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-12">
        <div className="mb-12">
          <h1 className="text-white text-4xl font-bold mb-4">Mini-dApp Interactions</h1>
          <p className="text-gray-400 text-lg">
            Embed interactive smart contract features directly on your landing pages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {miniDapps.map((dapp) => (
            <div
              key={dapp.id}
              onClick={() => setSelectedDapp(dapp.id)}
              className={`bg-gray-900 border ${
                selectedDapp === dapp.id ? 'border-blue-500' : 'border-gray-800'
              } rounded-lg p-6 cursor-pointer hover:border-blue-500 transition-colors`}
            >
              <div className={`w-16 h-16 ${dapp.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                <dapp.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">{dapp.name}</h3>
              <p className="text-gray-400 text-sm">{dapp.description}</p>
            </div>
          ))}
        </div>

        {selectedDapp === 'token-claim' && (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <GiftIcon className="w-8 h-8 text-green-500" />
              <h2 className="text-white text-2xl font-semibold">Token Claim Demo</h2>
            </div>

            {!isConnected ? (
              <div className="text-center py-12">
                <p className="text-white text-xl mb-2">Connect Your Wallet</p>
                <p className="text-gray-400">Please connect your wallet to claim tokens</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-black border border-gray-800 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-400">Available to Claim:</span>
                    <span className="text-green-500 font-bold text-2xl">100 TOKENS</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Gas Cost:</span>
                    <span className="text-white font-semibold">~0.0001 OKB</span>
                  </div>
                </div>

                <button
                  onClick={handleClaim}
                  disabled={isPending || isConfirming}
                  className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-lg shadow-lg transition-colors"
                >
                  {isPending || isConfirming ? (
                    <span className="flex items-center justify-center">
                      <ArrowPathIcon className="w-5 h-5 mr-2 animate-spin" />
                      {isPending ? 'Confirm in Wallet...' : 'Claiming...'}
                    </span>
                  ) : isSuccess ? (
                    <span className="flex items-center justify-center">
                      <CheckCircleIcon className="w-5 h-5 mr-2" />
                      Claimed Successfully!
                    </span>
                  ) : (
                    'Claim Tokens'
                  )}
                </button>

                {isSuccess && hash && (
                  <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4">
                    <p className="text-green-500 font-semibold mb-2">Claim Successful!</p>
                    <a
                      href={`https://www.okx.com/explorer/xlayer/tx/${hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-400 text-sm break-all"
                    >
                      View on Explorer →
                    </a>
                  </div>
                )}

                <div className="bg-black border border-blue-500 rounded-lg p-6">
                  <h3 className="text-white font-semibold mb-4">Embed Code</h3>
                  <pre className="bg-gray-900 text-gray-300 p-4 rounded-lg overflow-x-auto text-sm">
{`<iframe 
  src="https://your-dpage.xlayer/claim"
  width="100%"
  height="400"
  frameborder="0"
></iframe>`}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}

        {selectedDapp === 'governance-poll' && (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <ChartBarIcon className="w-8 h-8 text-blue-500" />
              <h2 className="text-white text-2xl font-semibold">Governance Poll Demo</h2>
            </div>

            <div className="space-y-6">
              <div className="bg-black border border-gray-800 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-4">Should we add feature X?</h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400">Yes</span>
                      <span className="text-white font-semibold">65%</span>
                    </div>
                    <div className="bg-gray-800 rounded-lg h-3 overflow-hidden">
                      <div className="bg-green-500 h-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400">No</span>
                      <span className="text-white font-semibold">35%</span>
                    </div>
                    <div className="bg-gray-800 rounded-lg h-3 overflow-hidden">
                      <div className="bg-red-500 h-full" style={{ width: '35%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-lg shadow-lg transition-colors">
                Cast Your Vote
              </button>
            </div>
          </div>
        )}

        {selectedDapp === 'nft-mint' && (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <PhotoIcon className="w-8 h-8 text-blue-500" />
              <h2 className="text-white text-2xl font-semibold">NFT Mint Preview Demo</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-black border border-gray-800 rounded-lg p-6">
                <div className="bg-gray-800 rounded-lg h-64 flex items-center justify-center mb-4">
                  <PhotoIcon className="w-24 h-24 text-gray-600" />
                </div>
                <h3 className="text-white font-semibold mb-2">Cool NFT #1234</h3>
                <p className="text-gray-400 text-sm mb-4">Limited edition collectible on X Layer</p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Price:</span>
                  <span className="text-white font-bold">0.1 OKB</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-black border border-gray-800 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-400">Remaining:</span>
                    <span className="text-white font-semibold">42 / 100</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Mint Price:</span>
                    <span className="text-white font-semibold">0.1 OKB</span>
                  </div>
                </div>

                <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-lg shadow-lg transition-colors">
                  Mint NFT
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 bg-gray-900 border border-gray-800 rounded-lg p-8">
          <div className="flex items-center space-x-3 mb-6">
            <SparklesIcon className="w-8 h-8 text-blue-500" />
            <h2 className="text-white text-2xl font-semibold">Why Mini-dApps?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-blue-500 text-4xl font-bold mb-2">&lt;2s</div>
              <div className="text-gray-400">Instant Interactions</div>
            </div>
            <div className="text-center">
              <div className="text-green-500 text-4xl font-bold mb-2">~$0.001</div>
              <div className="text-gray-400">Low Gas Costs</div>
            </div>
            <div className="text-center">
              <div className="text-blue-500 text-4xl font-bold mb-2">100%</div>
              <div className="text-gray-400">On-Chain Verified</div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
