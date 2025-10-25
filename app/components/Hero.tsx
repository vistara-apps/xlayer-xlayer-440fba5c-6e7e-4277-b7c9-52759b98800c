'use client';

import { RocketLaunchIcon, ShieldCheckIcon, BoltIcon } from '@heroicons/react/24/outline';

export default function Hero() {
  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="text-center">
          <h1 className="text-white text-5xl font-bold mb-6">
            Deploy Immutable Landing Pages on{' '}
            <span className="text-blue-500">X Layer</span>
          </h1>
          <p className="text-gray-400 text-xl mb-8 max-w-3xl mx-auto">
            Censorship-resistant, always-available dApp frontends powered by IPFS and X Layer smart contracts. 
            Pay only for what you use with OKB micro-transactions.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 w-64">
              <RocketLaunchIcon className="w-12 h-12 text-blue-500 mb-3 mx-auto" />
              <h3 className="text-white font-semibold mb-2">Fast Deployment</h3>
              <p className="text-gray-400 text-sm">Deploy in seconds with X Layer's 5,000 TPS</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 w-64">
              <ShieldCheckIcon className="w-12 h-12 text-green-500 mb-3 mx-auto" />
              <h3 className="text-white font-semibold mb-2">Immutable & Secure</h3>
              <p className="text-gray-400 text-sm">Content stored on IPFS, hashes on-chain</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 w-64">
              <BoltIcon className="w-12 h-12 text-blue-500 mb-3 mx-auto" />
              <h3 className="text-white font-semibold mb-2">Low Cost</h3>
              <p className="text-gray-400 text-sm">Negligible gas fees with OKB on X Layer</p>
            </div>
          </div>

          <div className="bg-gray-900 border border-blue-500 rounded-lg p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Network:</span>
              <span className="text-white font-semibold">X Layer (Chain ID: 196)</span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Gas Token:</span>
              <span className="text-white font-semibold">OKB</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">TPS:</span>
              <span className="text-green-500 font-semibold">5,000+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
