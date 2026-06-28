// Sample data for demo mode
export interface Certificate {
  studentId: string;
  studentName: string;
  course: string;
  issueDate: string;
  ipfsHash: string;
  isIssued: boolean;
  isRevoked: boolean;
}

export const sampleCertificates: Certificate[] = [
  {
    studentId: "STU001",
    studentName: "Alice Johnson",
    course: "Blockchain Development",
    issueDate: "2024-01-15",
    ipfsHash: "QmYwAPJzv5CZsnAzt8auVZRnLMZ8s8yFWB7GjH9NbBTqrR",
    isIssued: true,
    isRevoked: false,
  },
  {
    studentId: "STU002",
    studentName: "Bob Smith",
    course: "Smart Contract Security",
    issueDate: "2024-02-20",
    ipfsHash: "QmPZ9gcCEpqKTo6aq61g2nXGUhM4iCL3ewB6LDXZfVQPKn",
    isIssued: true,
    isRevoked: false,
  },
  {
    studentId: "STU003",
    studentName: "Carol Davis",
    course: "Web3 Full Stack",
    issueDate: "2024-03-10",
    ipfsHash: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
    isIssued: true,
    isRevoked: true,
  },
  {
    studentId: "STU004",
    studentName: "David Wilson",
    course: "DeFi Protocol Design",
    issueDate: "2024-04-05",
    ipfsHash: "QmYjtig7VJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE7o",
    isIssued: true,
    isRevoked: false,
  },
  {
    studentId: "STU005",
    studentName: "Eva Martinez",
    course: "NFT Development",
    issueDate: "2024-05-12",
    ipfsHash: "QmRHFgfXMhQ4E5ZSCdVLrDc9bwxhh8gXV6PELxYpL9kREE",
    isIssued: true,
    isRevoked: false,
  },
];

export const demoStats = {
  totalCertificates: 127,
  verificationsToday: 34,
  ownerAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
};
