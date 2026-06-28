import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ConfigModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ConfigModal = ({ open, onOpenChange }: ConfigModalProps) => {
  const [contractAddress, setContractAddress] = useState("");

  const handleSave = () => {
    // TODO: Save contract address to localStorage and initialize contract
    console.log("Contract address:", contractAddress);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Contract Configuration</DialogTitle>
          <DialogDescription>
            Enter your deployed smart contract address to connect the DApp.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="contract">Contract Address</Label>
            <Input
              id="contract"
              placeholder="0x..."
              value={contractAddress}
              onChange={(e) => setContractAddress(e.target.value)}
              className="font-mono"
            />
          </div>

          <div className="p-4 bg-muted rounded-lg space-y-2 text-sm">
            <p className="font-medium">Integration Steps:</p>
            <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
              <li>Deploy your Solidity contract</li>
              <li>Copy the contract address</li>
              <li>Add contract ABI to the project</li>
              <li>Initialize ethers.js provider</li>
            </ol>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleSave} className="flex-1">
            Save Configuration
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
