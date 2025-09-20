/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Truck, Users, MessageCircle, Shield, Smartphone, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Truck className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">Moving <span className="text-foreground">Bharat</span></h1>
              <p className="text-xs text-muted-foreground">Fast Forward Freight</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/listings" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Browse Loads
            </Link>
            <Link href="/auth/login" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Login
            </Link>
            <Link href="/auth/register" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Register
            </Link>
          </nav>

          <div className="flex items-center space-x-2">
            <Button asChild size="sm">
              <Link href="/auth/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6">
              India's #1 B2B Logistics Marketplace
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Connect Shippers with
              <span className="text-primary block">Logistics Providers</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Moving Bharat digitizes India's unorganized logistics sector, connecting enterprises with
              cargo services, packers & movers, and vehicle owners through simple load listings and WhatsApp connections.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/auth/register">Post a Load</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/listings">Browse Loads</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose Moving Bharat?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built for India's logistics sector with features that matter most to shippers and providers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Truck className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Simple Load Listings</CardTitle>
                <CardDescription>
                  Post your cargo requirements with origin, destination, weight, and timeline in minutes.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <MessageCircle className="w-10 h-10 text-primary mb-2" />
                <CardTitle>WhatsApp Integration</CardTitle>
                <CardDescription>
                  Connect directly with providers via WhatsApp for quick negotiations and bookings.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-10 h-10 text-primary mb-2" />
                <CardTitle>B2B Network</CardTitle>
                <CardDescription>
                  Connect with verified logistics companies, cargo services, and vehicle owners.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Smartphone className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Mobile-First Design</CardTitle>
                <CardDescription>
                  Progressive Web App that works seamlessly on mobile devices and can be installed.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Secure & Compliant</CardTitle>
                <CardDescription>
                  Built with data privacy in mind, compliant with Indian regulations like DPDP Act.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Globe className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Pan-India Coverage</CardTitle>
                <CardDescription>
                  Connect with logistics partners across all major cities and regions in India.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">90%</div>
              <p className="text-muted-foreground">of India's logistics sector is unorganized</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">₹427B</div>
              <p className="text-muted-foreground">logistics market size in 2024</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">63%</div>
              <p className="text-muted-foreground">of logistics spend is spot demand</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Fast Forward Your Logistics Business?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of shippers and providers already using Moving Bharat
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/register">Start as Shipper</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link href="/auth/register?role=provider">Start as Provider</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-muted/30">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <Truck className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-primary">Moving <span className="text-foreground">Bharat</span></span>
            </div>

            <div className="flex space-x-6 text-sm text-muted-foreground">
              <Link href="/about" className="hover:text-primary transition-colors">About</Link>
              <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Moving Bharat. Digitizing India's logistics sector.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
