import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const isAdmin = true; // Demo: set to true for demo purposes

  const handleConnectWallet = () => {
    // TODO: Implement wallet connection with ethers.js
    // Example:
    // const provider = new ethers.BrowserProvider(window.ethereum);
    // const signer = await provider.getSigner();
    // const address = await signer.getAddress();
    
    // Demo mode: simulate wallet connection
    setIsConnected(true);
    setWalletAddress("0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb");
  };

  return (
    <div className="min-h-screen flex flex-col w-full">
      <Navbar
        onConnectWallet={handleConnectWallet}
        isConnected={isConnected}
        walletAddress={walletAddress}
        isAdmin={isAdmin}
      />
      <div className="flex flex-1 w-full">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
