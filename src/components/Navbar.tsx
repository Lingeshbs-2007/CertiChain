import { Button } from "@/components/ui/button";
import { Shield, Settings } from "lucide-react";
import { useState, useEffect } from "react";
import { ConfigModal } from "./ConfigModal";
import { connectWallet, getConnectedWallet } from "../utils/web3";

interface NavbarProps {
  isAdmin?: boolean;
}

export const Navbar = ({ isAdmin = false }: NavbarProps) => {
  const [configOpen, setConfigOpen] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  // ✅ Check if wallet already connected (auto load)
  useEffect(() => {
    const checkWallet = async () => {
      const address = await getConnectedWallet();
      if (address) {
        setWalletAddress(address);
        setIsConnected(true);
      }
    };
    checkWallet();
  }, []);

  // ✅ Handle wallet connect click
  const handleConnect = async () => {
    const address = await connectWallet();
    if (address) {
      setWalletAddress(address);
      setIsConnected(true);
    }
  };

  return (
    <>
      <nav className="bg-card border-b border-border sticky top-0 z-40 h-16 flex items-center px-6 shadow-sm">
        <div className="flex items-center gap-3">
          <Shield className="h-7 w-7 text-primary" />
          <span className="text-xl font-semibold text-foreground">
            CertiChain
          </span>
        </div>

        <div className="ml-auto flex items-center gap-3">
          {isAdmin && (
            <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
              Admin
            </span>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setConfigOpen(true)}
            className="text-muted-foreground hover:text-foreground"
          >
            <Settings className="h-5 w-5" />
          </Button>

          {isConnected && walletAddress ? (
            <div className="px-4 py-2 bg-muted rounded-lg text-sm font-mono">
              {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
            </div>
          ) : (
            <Button onClick={handleConnect}>Connect Wallet</Button>
          )}
        </div>
      </nav>

      <ConfigModal open={configOpen} onOpenChange={setConfigOpen} />
    </>
  );
};
