'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { 
  CloudArrowUpIcon, 
  CheckCircleIcon, 
  ExclamationCircleIcon,
  ArrowPathIcon 
} from '@heroicons/react/24/outline';

export default function DeploySection() {
  const { address, isConnected } = useAccount();
  const [ipfsCid, setIpfsCid] = useState('');
  const [pageName, setPageName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const { data: hash, writeContract, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadStatus('idle');

    try {
      // Simulate IPFS upload (in production, use actual IPFS client)
      await new Promise(resolve => setTimeout(resolve, 2000));
      const mockCid = `Qm${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
      setIpfsCid(mockCid);
      setUploadStatus('success');
    } catch (error) {
      console.error('Upload failed:', error);
      setUploadStatus('error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeploy = async () => {
    if (!ipfsCid || !pageName) return;

    // Mock contract deployment - replace with actual contract ABI and address
    const mockContractAddress = '0x1234567890123456789012345678901234567890';
    
    try {
      writeContract({
        address: mockContractAddress as `0x${string}`,
        abi: [
          {
            name: 'deployPage',
            type: 'function',
            stateMutability: 'payable',
            inputs: [
              { name: 'name', type: 'string' },
              { name: 'ipfsCid', type: 'string' }
            ],
            outputs: []
          }
        ],
        functionName: 'deployPage',
        args: [pageName, ipfsCid],
        value: parseEther('0.001'),
      });
    } catch (error) {
      console.error('Deployment failed:', error);
    }
  };

  return (
    <section className="bg-black py-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="text-center mb-12">
          <h2 className="text-white text-4xl font-bold mb-4">Deploy Your Landing Page</h2>
          <p className="text-gray-400 text-lg">
            Upload your files to IPFS and deploy to X Layer in minutes
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
          {!isConnected ? (
            <div className="text-center py-12">
              <ExclamationCircleIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <p className="text-white text-xl mb-2">Connect Your Wallet</p>
              <p className="text-gray-400">Please connect your OKX Wallet to deploy pages</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label className="block text-white font-semibold mb-2">
                  Page Name
                </label>
                <input
                  type="text"
                  value={pageName}
                  onChange={(e) => setPageName(e.target.value)}
                  placeholder="My Awesome dApp"
                  className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  Upload Files (HTML/CSS/JS Bundle)
                </label>
                <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    accept=".html,.zip"
                    className="hidden"
                    id="file-upload"
                    disabled={isUploading}
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    {isUploading ? (
                      <ArrowPathIcon className="w-12 h-12 text-blue-500 animate-spin mb-4" />
                    ) : uploadStatus === 'success' ? (
                      <CheckCircleIcon className="w-12 h-12 text-green-500 mb-4" />
                    ) : (
                      <CloudArrowUpIcon className="w-12 h-12 text-gray-400 mb-4" />
                    )}
                    <span className="text-white font-semibold mb-2">
                      {isUploading ? 'Uploading to IPFS...' : uploadStatus === 'success' ? 'Upload Successful!' : 'Click to upload'}
                    </span>
                    <span className="text-gray-400 text-sm">
                      HTML, CSS, JS bundle or ZIP file
                    </span>
                  </label>
                </div>
              </div>

              {ipfsCid && (
                <div className="bg-black border border-green-500 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">IPFS CID:</p>
                  <p className="text-green-500 font-mono text-sm break-all">{ipfsCid}</p>
                </div>
              )}

              <div className="bg-black border border-gray-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400">Estimated Gas Cost:</span>
                  <span className="text-white font-semibold">~0.001 OKB</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400">Deployment Fee:</span>
                  <span className="text-white font-semibold">0.001 OKB</span>
                </div>
                <div className="flex items-center justify-between border-t border-gray-800 pt-4">
                  <span className="text-white font-semibold">Total Cost:</span>
                  <span className="text-blue-500 font-bold text-xl">~0.002 OKB</span>
                </div>
              </div>

              <button
                onClick={handleDeploy}
                disabled={!ipfsCid || !pageName || isPending || isConfirming}
                className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-lg shadow-lg transition-colors"
              >
                {isPending || isConfirming ? (
                  <span className="flex items-center justify-center">
                    <ArrowPathIcon className="w-5 h-5 mr-2 animate-spin" />
                    {isPending ? 'Confirm in Wallet...' : 'Deploying...'}
                  </span>
                ) : isSuccess ? (
                  <span className="flex items-center justify-center">
                    <CheckCircleIcon className="w-5 h-5 mr-2" />
                    Deployed Successfully!
                  </span>
                ) : (
                  'Deploy to X Layer'
                )}
              </button>

              {isSuccess && hash && (
                <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4">
                  <p className="text-green-500 font-semibold mb-2">Deployment Successful!</p>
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
            </div>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 text-center">
            <div className="text-blue-500 text-3xl font-bold mb-2">1</div>
            <div className="text-white font-semibold mb-2">Upload to IPFS</div>
            <div className="text-gray-400 text-sm">Your files are stored on decentralized IPFS</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 text-center">
            <div className="text-blue-500 text-3xl font-bold mb-2">2</div>
            <div className="text-white font-semibold mb-2">Deploy Contract</div>
            <div className="text-gray-400 text-sm">Smart contract stores IPFS hash on X Layer</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 text-center">
            <div className="text-blue-500 text-3xl font-bold mb-2">3</div>
            <div className="text-white font-semibold mb-2">Go Live</div>
            <div className="text-gray-400 text-sm">Your page is now censorship-resistant</div>
          </div>
        </div>
      </div>
    </section>
  );
}
