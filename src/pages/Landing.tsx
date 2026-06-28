import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, FileCheck, Database, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";



export default function Landing() {
  const navigate = useNavigate();

  const steps = [
    {
      icon: Shield,
      title: "Issue Certificate",
      description: "Authorized admins issue certificates with student details and IPFS hash",
    },
    {
      icon: Database,
      title: "Store On-Chain",
      description: "Certificate data is securely stored on the blockchain, immutable and transparent",
    },
    {
      icon: FileCheck,
      title: "Verify Instantly",
      description: "Anyone can verify certificate authenticity by entering the student ID",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="px-6 py-20 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
          <Shield className="h-4 w-4" />
          Blockchain-Powered Verification
        </div>
        
        <h1 className="text-5xl font-bold mb-6 text-foreground">
          Blockchain-Based Certificate
          <br />
          Verification System
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Combat fake certificates with decentralized verification. Issue, store, and verify educational 
          certificates on the blockchain with complete transparency and security.
        </p>

        <div className="flex gap-4 justify-center">
          <Button size="lg" onClick={() => navigate("/dashboard")}>
            Connect Wallet
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate("/verify")}>
            Try Demo: Verify Certificate
          </Button>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="px-6 py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-8">
              <div className="h-12 w-12 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">⚠️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">The Problem</h3>
              <p className="text-muted-foreground">
                Traditional certificates are easy to forge, difficult to verify, and prone to data loss. 
                Organizations waste time and resources on manual verification processes.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <div className="h-12 w-12 bg-success/10 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Our Solution</h3>
              <p className="text-muted-foreground">
                Leverage blockchain technology to create tamper-proof, instantly verifiable certificates. 
                No intermediaries, complete transparency, and permanent record-keeping.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="h-full">
                  <CardContent className="p-6 text-center">
                    <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <step.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="absolute -top-3 -right-3 h-8 w-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16 bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">
            Connect your wallet to start issuing and verifying blockchain certificates
          </p>
          <Button size="lg" variant="secondary" onClick={() => navigate("/dashboard")}>
            Launch Dashboard
          </Button>
        </div>
      </section>
    </div>
  );
}
