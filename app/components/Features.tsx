'use client';

import { 
  CloudArrowUpIcon, 
  DocumentTextIcon, 
  CubeTransparentIcon,
  SparklesIcon 
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: CloudArrowUpIcon,
    title: 'Immutable dApp Landing Page Deployment',
    description: 'Deploy static HTML/CSS/JS landing pages as immutable smart contracts on X Layer with IPFS content pointers.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500',
  },
  {
    icon: DocumentTextIcon,
    title: 'On-Chain Content & Asset Management',
    description: 'Upload website assets to IPFS and manage content hashes via X Layer smart contracts for auditable version control.',
    color: 'text-green-500',
    bgColor: 'bg-green-500',
  },
  {
    icon: CubeTransparentIcon,
    title: 'OKX Wallet Direct Connect',
    description: 'Seamless wallet connection optimized for OKX Wallet with identity verification and personalization capabilities.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500',
  },
  {
    icon: SparklesIcon,
    title: 'Mini-dApp Interactions',
    description: 'Embed interactive smart contract features like token claims, governance polls, and NFT minting directly on landing pages.',
    color: 'text-green-500',
    bgColor: 'bg-green-500',
  },
];

export default function Features() {
  return (
    <section className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl font-bold mb-4">Core Features</h2>
          <p className="text-gray-400 text-lg">
            Everything you need for censorship-resistant dApp hosting
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-black border border-gray-800 rounded-lg p-8 hover:border-blue-500 transition-colors"
            >
              <div className={`w-16 h-16 ${feature.bgColor} rounded-lg flex items-center justify-center mb-6`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white text-2xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-400 text-base leading-7">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-black border border-gray-800 rounded-lg p-8">
          <h3 className="text-white text-2xl font-semibold mb-6 text-center">
            Why X Layer?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-blue-500 text-4xl font-bold mb-2">5,000+</div>
              <div className="text-gray-400">Transactions Per Second</div>
            </div>
            <div className="text-center">
              <div className="text-green-500 text-4xl font-bold mb-2">~$0.001</div>
              <div className="text-gray-400">Average Gas Cost</div>
            </div>
            <div className="text-center">
              <div className="text-blue-500 text-4xl font-bold mb-2">&lt;2s</div>
              <div className="text-gray-400">Block Finality</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
