// src/pages/Dashboard.tsx
import { StatCard } from "@/components/StatCard";
import { FileCheck, Activity, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEthereumContract, connectWallet } from "../utils/web3";
import { QRCodeSVG } from "qrcode.react";

export default function Dashboard() {
  const [totalCertificates, setTotalCertificates] = useState<number>(0);
  const [verificationsToday, setVerificationsToday] = useState<number>(0);
  const [ownerAddress, setOwnerAddress] = useState<string>("");
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [qrValue, setQrValue] = useState<string | null>(null);

  const navigate = useNavigate();

 useEffect(() => {
  const loadBlockchainData = async () => {
    try {
      const contract = await getEthereumContract();
      const owner = await contract.owner();
      setOwnerAddress(owner);

      const total = await contract.totalCertificates();
      setTotalCertificates(Number(total));

      const verifs = await contract.verificationsToday();
      setVerificationsToday(Number(verifs));

      const ids = await contract.getAllStudentIds();
      const issuedCertificates = [];

      for (const id of ids) {
        const cert = await contract.getCertificate(id);
        const [studentName, course, issueDate, ipfsHash, isIssued] = cert;
        if (isIssued) {
          issuedCertificates.push({
            studentId: id,
            studentName,
            course,
            issueDate,
            ipfsHash,
            isRevoked: false,
            isIssued,
          });
        }
      }

      setCertificates(issuedCertificates);
    } catch (err) {
      console.error("Error loading blockchain data:", err);
      setOwnerAddress("Not Connected");
    } finally {
      setLoading(false);
    }
  };

  loadBlockchainData();
}, []);

const handleRevoke = async (studentId: string) => {
  try {
    const contract = await getEthereumContract();

    const tx = await contract.revokeCertificate(studentId);
    await tx.wait();

    alert("Certificate revoked successfully");

    // refresh the page data
    window.location.reload();

  } catch (error) {
    console.error("Error revoking certificate:", error);
  }
};

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Overview of certificate management system</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <StatCard title="Total Certificates" value={totalCertificates} icon={FileCheck} trend="+12 this month" />
        <StatCard title="Verifications Today" value={verificationsToday} icon={Activity} trend="+5 from yesterday" />
        <StatCard
          title="Contract Owner"
          value={ownerAddress ? `${ownerAddress.slice(0, 6)}...${ownerAddress.slice(-4)}` : "Not Connected"}
          icon={User}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Issued Certificates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Student ID</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Course</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Issue Date</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {certificates.length === 0 && !loading ? (
                  <tr>
                    <td colSpan={6} className="py-6 px-4 text-center text-muted-foreground">
                      No certificates found on-chain. Issue one from the Issue page.
                    </td>
                  </tr>
                ) : (
                  certificates.map((cert, index) => (
                    <tr key={cert.studentId} className={index % 2 === 0 ? "bg-muted/30" : ""}>
                      <td className="py-3 px-4 font-mono text-sm">{cert.studentId}</td>
                      <td className="py-3 px-4">{cert.studentName}</td>
                      <td className="py-3 px-4">{cert.course}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{cert.issueDate}</td>
                      <td className="py-3 px-4">
                        {cert.isRevoked ? <Badge variant="destructive">Revoked</Badge> : <Badge className="badge-success">Active</Badge>}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => navigate(`/verify?id=${cert.studentId}`)}>View</Button>
                          <Button
                            size="sm"
                           variant="outline"
                           onClick={() =>
                              setQrValue(`${window.location.origin}/verify?id=${cert.studentId}`)
                        }
                         >
                        QR
                     </Button>
                          {!cert.isRevoked && (
                                    <Button
                                     size="sm"
                                    variant="destructive"
                                   onClick={() => handleRevoke(cert.studentId)}
                                     >
                                  Revoke
                               </Button>
                              )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {certificates.length === 0 && !loading && (
            <div className="mt-4 p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground">
              <p className="font-medium mb-1">📝 Demo Mode Active</p>
              <p>Currently no certificates found on-chain. Issue a certificate (as the owner) to populate the table.</p>
            </div>
          )}
        </CardContent>
      </Card>
      {qrValue && (
           <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded-lg text-center">
         <h2 className="text-lg font-semibold mb-4">Certificate QR Code</h2>

         <QRCodeSVG value={qrValue} size={200} />

         <p className="mt-3 text-sm text-muted-foreground">
             Scan to verify certificate
         </p>

           <Button className="mt-4" onClick={() => setQrValue(null)}>
             Close
         </Button>
    </div>
  </div>
)}
    </div>
  );
}

