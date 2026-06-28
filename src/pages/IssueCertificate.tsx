import { getEthereumContract } from "../utils/web3";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Loader2, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";

type Status = "idle" | "pending" | "success" | "error";

export default function IssueCertificate() {
  const [status, setStatus] = useState<Status>("idle");
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    studentId: "",
    studentName: "",
    course: "",
    issueDate: "",
    ipfsHash: "",
  });
const [certificateFile, setCertificateFile] = useState(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("pending");

    try {
       if (!certificateFile) {
           toast({
              title: "Upload Required",
              description: "Please upload a certificate file first.",
              variant: "destructive",
      });
      setStatus("idle");
      return;
    }
      const contract =  await getEthereumContract();
      const formDataIPFS = new FormData();
      formDataIPFS.append("file", certificateFile);

     const res = await axios.post(
    "https://api.pinata.cloud/pinning/pinFileToIPFS",
    formDataIPFS,
    {
       headers: {
       "Content-Type": "multipart/form-data",
       pinata_api_key: import.meta.env.VITE_PINATA_API_KEY,
      pinata_secret_api_key: import.meta.env.VITE_PINATA_SECRET_API_KEY,
    },
  }
);

const ipfsHash = res.data.IpfsHash;
      setFormData({ ...formData, ipfsHash: ipfsHash });

      const tx = await contract.issueCertificate(
        formData.studentId,
        formData.studentName,
        formData.course,
        formData.issueDate,
        ipfsHash
      );

      await tx.wait();

      setStatus("success");
      toast({
        title: "Certificate Issued Successfully",
        description: `Certificate for ${formData.studentName} has been recorded on-chain.`,
      });

      // Reset form
      setFormData({
        studentId: "",
        studentName: "",
        course: "",
        issueDate: "",
        ipfsHash: "",
      });

      setTimeout(() => setStatus("idle"), 3000);
    } catch (error) {
      console.error(error);
      setStatus("error");
      toast({
        title: "Transaction Failed",
        description: "Failed to issue certificate. Please try again.",
        variant: "destructive",
      });
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Issue Certificate</h1>
        <p className="text-muted-foreground">
          Create and record a new certificate on the blockchain
        </p>
      </div>

      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium text-primary mb-1">Admin Only</p>
          <p className="text-primary/80">
            Only the contract owner can issue certificates. Ensure you're connected with the authorized wallet.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Certificate Details</CardTitle>
          <CardDescription>Enter the student and course information</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID</Label>
                <Input
                  id="studentId"
                  placeholder="STU001"
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="studentName">Student Name</Label>
                <Input
                  id="studentName"
                  placeholder="John Doe"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="course">Course Name</Label>
              <Input
                id="course"
                placeholder="Blockchain Development"
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="issueDate">Issue Date</Label>
                <Input
                  id="issueDate"
                  type="date"
                  value={formData.issueDate}
                  onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ipfsHash">IPFS Hash</Label>
                <Input
                   id="ipfsHash"
                   placeholder="IPFS hash will appear automatically"
                   className="font-mono text-sm"
                   value={formData.ipfsHash}
                   readOnly
                 />
              </div>
            </div>
   <div className="space-y-2">
  <Label htmlFor="certificateFile">Upload Certificate</Label>

  <div className="flex items-center justify-between border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 hover:bg-gray-100 transition">
    
    <span className="text-sm text-gray-600">
      {certificateFile ? certificateFile.name : "No file chosen"}
    </span>

    <label
      htmlFor="certificateFile"
      className="cursor-pointer bg-primary text-white px-4 py-1.5 rounded-md text-sm hover:opacity-90 transition"
    >
      Choose File
    </label>

    <input
      id="certificateFile"
      type="file"
      accept=".pdf,.png,.jpg,.jpeg"
      className="hidden"
      onChange={(e) => {
        if (e.target.files) {
          setCertificateFile(e.target.files[0]);
        }
      }}
    />
  </div>

  <p className="text-xs text-muted-foreground">
    Upload certificate file (PDF, PNG, JPG)
  </p>
</div>

            <Button type="submit" className="w-full" disabled={status === "pending"}>
              {status === "pending" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {status === "pending" ? "Issuing Certificate..." : "Issue Certificate"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Transaction Status */}
      {status !== "idle" && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              {status === "pending" && (
                <>
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <div>
                    <p className="font-medium">Transaction Pending</p>
                    <p className="text-sm text-muted-foreground">
                      Waiting for blockchain confirmation...
                    </p>
                  </div>
                </>
              )}

              {status === "success" && (
                <>
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="font-medium text-green-600">Transaction Successful</p>
                    <p className="text-sm text-muted-foreground">
                      Certificate has been issued and recorded on-chain.
                    </p>
                  </div>
                </>
              )}

              {status === "error" && (
                <>
                  <XCircle className="h-8 w-8 text-red-600" />
                  <div>
                    <p className="font-medium text-red-600">Transaction Failed</p>
                    <p className="text-sm text-muted-foreground">
                      Please check your connection and try again.
                    </p>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
