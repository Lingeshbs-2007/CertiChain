import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { Search, CheckCircle2, XCircle, ExternalLink } from "lucide-react";
import { sampleCertificates, Certificate } from "@/lib/sampleData";
import { useSearchParams } from "react-router-dom";
import { getEthereumContract } from "../utils/web3";


export default function VerifyCertificate() {
  const [searchParams] = useSearchParams();
  const [studentId, setStudentId] = useState(searchParams.get("id") || "");
  const [result, setResult] = useState<Certificate | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setStudentId(id);
      handleVerify(id);
    }
  }, [searchParams]);

  const handleVerify = async (id?: string) => {
    const searchId = id || studentId;
    if (!searchId) return;

    setLoading(true);
    setSearched(false);

    // TODO: call contract.getCertificate(studentId) via ethers.js
    // Example:
    // const certificate = await contract.getCertificate(searchId);
    // if (certificate.isIssued) {
    //   setResult({
    //     studentId: searchId,
    //     studentName: certificate.studentName,
    //     course: certificate.course,
    //     issueDate: certificate.issueDate,
    //     ipfsHash: certificate.ipfsHash,
    //     isIssued: certificate.isIssued,
    //     isRevoked: false,
    //   });
    // }

   try {
  const contract = await getEthereumContract();
  await contract.verifyCertificate(searchId);
  const certificate = await contract.getCertificate(searchId);

  const [studentName, course, issueDate, ipfsHash, isIssued] = certificate;
  const ipfsUrl = `https://gateway.pinata.cloud/ipfs/${ipfsHash}`;

  if (isIssued) {
    setResult({
      studentId: searchId,
      studentName,
      course,
      issueDate,
      ipfsHash,
      isIssued: true,
      isRevoked: false,
    });
  } else {
    setResult(null);
  }
} catch (error) {
  console.error("Verification Error:", error);
  setResult(null);
}

setSearched(true);
setLoading(false);
  };

  const isValid = result && result.isIssued && !result.isRevoked;
  const isRevoked = result && result.isRevoked;
  const notFound = searched && !result;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Verify Certificate</h1>
        <p className="text-muted-foreground">Check certificate authenticity using Student ID</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Enter Student ID</CardTitle>
          <CardDescription>Verify any certificate issued through this system</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleVerify();
            }}
            className="flex gap-3"
          >
            <div className="flex-1 space-y-2">
              <Label htmlFor="studentId" className="sr-only">
                Student ID
              </Label>
              <Input
                id="studentId"
                placeholder="Enter Student ID (e.g., STU001)"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="font-mono"
              />
            </div>
            <Button type="submit" disabled={loading || !studentId}>
              {loading ? "Verifying..." : "Verify"}
              <Search className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <div className="mt-4 text-sm text-muted-foreground">
            <p>Try these sample IDs: STU001, STU002, STU003, STU004, STU005</p>
          </div>
        </CardContent>
      </Card>

      {/* Verification Result */}
      {searched && isValid && result && (
        <Card className="border-success">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="text-xl font-semibold">Certificate Verified</h3>
                  <Badge className="badge-success">Valid</Badge>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Student ID</p>
                    <p className="font-mono font-medium">{result.studentId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Student Name</p>
                    <p className="font-medium">{result.studentName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Course</p>
                    <p className="font-medium">{result.course}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Issue Date</p>
                    <p className="font-medium">{result.issueDate}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-2">IPFS Hash</p>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 px-3 py-2 bg-muted rounded font-mono text-sm break-all">
                      {result.ipfsHash}
                    </code>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        window.open(`https://ipfs.io/ipfs/${result.ipfsHash}`, "_blank")
                      }
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="mt-6">
                    <p className="font-medium mb-2">Certificate Preview</p>

                 <iframe
                    src={`https://gateway.pinata.cloud/ipfs/${result.ipfsHash}`}
                    className="w-full h-[500px] border rounded-lg"
                      title="Certificate"
                   ></iframe>
              </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {searched && isRevoked && result && (
        <Card className="border-destructive">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 bg-destructive/10 rounded-full flex items-center justify-center flex-shrink-0">
                <XCircle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold">Certificate Revoked</h3>
                  <Badge variant="destructive">Revoked</Badge>
                </div>
                <p className="text-muted-foreground">
                  This certificate was issued to <strong>{result.studentName}</strong> but has been
                  revoked by the administrator.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {notFound && (
        <Card className="border-destructive">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 bg-destructive/10 rounded-full flex items-center justify-center flex-shrink-0">
                <XCircle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold">Certificate Not Found</h3>
                  <Badge variant="destructive">Invalid</Badge>
                </div>
                <p className="text-muted-foreground">
                  No certificate found with ID <strong>{studentId}</strong>. This may be a fake
                  certificate or the ID may be incorrect.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Compare File Section */}
      <Card>
        <CardHeader>
          <CardTitle>Compare Certificate File (Optional)</CardTitle>
          <CardDescription>
            Upload a certificate file to compare with the on-chain IPFS data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed rounded-lg p-8 text-center">
            <p className="text-sm text-muted-foreground mb-2">
              Drag and drop a PDF or image file here
            </p>
            <Button variant="outline" size="sm">
              Browse Files
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            * File comparison feature - UI placeholder for future implementation
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
