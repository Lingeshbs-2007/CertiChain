import { ethers } from "ethers";
import contractABI from "../contracts/certichain.json";
import { contractAddress } from "../contracts/config";

// ✅ Connect wallet
export const connectWallet = async () => {
  if (!window.ethereum) {
    alert("Please install MetaMask to use this app.");
    return null;
  }

  try {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    console.log("✅ Wallet connected:", accounts[0]);
    return accounts[0];
  } catch (error) {
    console.error("❌ Wallet connection failed:", error);
    return null;
  }
};

// ✅ Get Ethereum contract
export const getEthereumContract = async () => {
  if (!window.ethereum) {
    alert("MetaMask not detected! Please install MetaMask.");
    throw new Error("No crypto wallet found");
  }

  // Create provider and signer correctly
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner(); // ✅ FIXED: must await signer
  const contract = new ethers.Contract(contractAddress, contractABI, signer);
  return contract;
};

// ✅ Get contract owner
export const getContractOwner = async () => {
  try {
    const contract = await getEthereumContract();
    const owner = await contract.owner();
    console.log("Contract Owner:", owner);
    return owner;
  } catch (err) {
    console.error("Error fetching contract owner:", err);
    return null;
  }
};

// ✅ Check connected wallet (if already connected)
export const getConnectedWallet = async () => {
  if (!window.ethereum) return null;
  try {
    const accounts = await window.ethereum.request({ method: "eth_accounts" });
    return accounts.length > 0 ? accounts[0] : null;
  } catch (error) {
    console.error("Error fetching connected wallet:", error);
    return null;
  }
};
