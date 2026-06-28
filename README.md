# CertiChain - Blockchain Certificate Verification DApp

A professional React frontend for a decentralized certificate verification system built with React, TypeScript, and Tailwind CSS.

## 🎯 Overview

This DApp provides a complete UI for blockchain-based certificate management with the following features:

- **Issue Certificates** (Admin only): Create and record certificates on-chain
- **Verify Certificates**: Public verification by Student ID
- **Dashboard**: View all issued certificates with status
- **Demo Mode**: Test with sample data without blockchain connection

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:8080`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Top navigation with wallet connection
│   ├── Sidebar.tsx     # Side navigation menu
│   ├── Layout.tsx      # Main layout wrapper
│   ├── StatCard.tsx    # Dashboard statistics card
│   └── ConfigModal.tsx # Contract configuration modal
├── pages/              # Main application pages
│   ├── Landing.tsx     # Home page with CTA
│   ├── Dashboard.tsx   # Certificate management dashboard
│   ├── IssueCertificate.tsx  # Admin certificate issuance
│   └── VerifyCertificate.tsx # Public verification tool
├── lib/
│   ├── utils.ts        # Utility functions
│   └── sampleData.ts   # Demo data for testing
└── components/ui/      # shadcn UI components
```

## 🔗 Blockchain Integration

### Smart Contract Functions Required

Your Solidity contract should implement these functions:

```solidity
// Issue a new certificate (owner only)
function issueCertificate(
    string memory studentId,
    string memory studentName,
    string memory course,
    string memory issueDate,
    string memory ipfsHash
) public onlyOwner

// Get certificate details
function getCertificate(string memory studentId)
    public view returns (
        string memory studentName,
        string memory course,
        string memory issueDate,
        string memory ipfsHash,
        bool isIssued
    )

// Revoke a certificate (owner only)
function revokeCertificate(string memory studentId)
    public onlyOwner
```

### Integration Steps

1. **Deploy Your Contract**
   - Deploy the Solidity contract to your preferred network (Ethereum, Polygon, etc.)
   - Note the contract address and ABI

2. **Install ethers.js**
   ```bash
   npm install ethers
   ```

3. **Add Contract Configuration**
   
   Create `src/lib/contract.ts`:
   ```typescript
   import { ethers } from 'ethers';

   // Add your contract ABI here
   const CONTRACT_ABI = [
     // ... your ABI from compilation
   ];

   // Contract address from deployment
   const CONTRACT_ADDRESS = "0x...";

   // Initialize provider
   export const getProvider = () => {
     if (typeof window.ethereum !== 'undefined') {
       return new ethers.BrowserProvider(window.ethereum);
     }
     throw new Error('MetaMask not installed');
   };

   // Get contract instance
   export const getContract = async () => {
     const provider = getProvider();
     const signer = await provider.getSigner();
     return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
   };
   ```

4. **Update Component Integration Points**

   The following locations have `TODO` comments for blockchain integration:

   **Wallet Connection** (`src/components/Layout.tsx`):
   ```typescript
   const handleConnectWallet = async () => {
     const provider = new ethers.BrowserProvider(window.ethereum);
     await provider.send("eth_requestAccounts", []);
     const signer = await provider.getSigner();
     const address = await signer.getAddress();
     setWalletAddress(address);
     setIsConnected(true);
   };
   ```

   **Issue Certificate** (`src/pages/IssueCertificate.tsx`):
   ```typescript
   const contract = await getContract();
   const tx = await contract.issueCertificate(
     formData.studentId,
     formData.studentName,
     formData.course,
     formData.issueDate,
     formData.ipfsHash
   );
   await tx.wait();
   ```

   **Verify Certificate** (`src/pages/VerifyCertificate.tsx`):
   ```typescript
   const contract = await getContract();
   const certificate = await contract.getCertificate(studentId);
   
   if (certificate.isIssued) {
     setResult({
       studentId,
       studentName: certificate.studentName,
       course: certificate.course,
       issueDate: certificate.issueDate,
       ipfsHash: certificate.ipfsHash,
       isIssued: certificate.isIssued,
       isRevoked: false
     });
   }
   ```

   **Revoke Certificate** (`src/pages/Dashboard.tsx`):
   ```typescript
   const contract = await getContract();
   const tx = await contract.revokeCertificate(studentId);
   await tx.wait();
   ```

## 🎨 Design System

The app uses a professional color scheme:

- **Primary Blue**: `#2563EB` - Main theme color
- **Success Green**: `#16A34A` - Valid certificates
- **Error Red**: `#DC2626` - Invalid/revoked certificates
- **Background**: `#F9FAFB` - Light gray
- **Text**: `#111827` - Dark gray

All colors are defined in `src/index.css` and `tailwind.config.ts` using semantic tokens.

## 🔧 Configuration

### Contract Setup

1. Click the settings icon in the navbar
2. Enter your deployed contract address
3. The contract ABI should be added to `src/lib/contract.ts`

### Demo Mode

The app includes sample data for testing without blockchain connection. Sample certificates are defined in `src/lib/sampleData.ts`.

Try these sample Student IDs:
- STU001 - Active certificate
- STU002 - Active certificate
- STU003 - Revoked certificate
- STU004 - Active certificate
- STU005 - Active certificate

## 📱 Responsive Design

The UI is fully responsive and works on:
- Desktop (1920px+)
- Laptop (1024px+)
- Tablet (768px+)
- Mobile (320px+)

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Lucide Icons** - Icon library
- **React Router** - Navigation
- **ethers.js** - Blockchain interaction (to be integrated)

## 📦 Build for Production

```bash
# Build the app
npm run build

# Preview production build
npm run preview
```

The built files will be in the `dist/` directory.

## 🚀 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Connect your Git repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

For issues and questions:
- Check the inline TODO comments in the code
- Review the integration steps above
- Open an issue on GitHub

## 🎓 Learning Resources

- [ethers.js Documentation](https://docs.ethers.org/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

---

Built with ❤️ using React and Tailwind CSS
