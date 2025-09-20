/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Truck, Target, Users, Globe, Award, Heart, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <Truck className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-primary">Moving <span className="text-foreground">Bharat</span></span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Truck className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              About Moving Bharat
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Fast Forward India's Logistics Sector
            </p>
          </div>

          {/* Mission Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-6 h-6 text-primary" />
                <span>Our Mission</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Moving Bharat is on a mission to digitize India's largely unorganized logistics sector,
                connecting shippers with logistics providers through simple, efficient, and transparent technology.
                We believe in empowering businesses of all sizes to access quality logistics services while
                helping providers discover new opportunities.
              </p>
            </CardContent>
          </Card>

          {/* Problem Statement */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>The Challenge</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                India's logistics sector, valued at ₹427 billion in 2024, remains 90% unorganized.
                This leads to:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">Limited visibility</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">Inefficient discovery</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">Lack of standardized</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">Communication barriers</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">Trust and reliability issues</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">Limited technology adoption</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Solution */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-6 h-6 text-primary" />
                <span>Our Solution</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Moving Bharat provides a simple, mobile-first platform that addresses these challenges:
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Easy Connections</h3>
                  <p className="text-sm text-muted-foreground">
                    Simple load listings and WhatsApp integration for quick communication
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Pan-India Reach</h3>
                  <p className="text-sm text-muted-foreground">
                    Connect with logistics partners across all major cities and regions
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Trust & Transparency</h3>
                  <p className="text-sm text-muted-foreground">
                    Verified profiles and clear communication channels
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Values */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="w-6 h-6 text-primary" />
                <span>Our Values</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">For Shippers</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Quick access to verified logistics providers</li>
                    <li>• Transparent pricing and service information</li>
                    <li>• Efficient communication via WhatsApp</li>
                    <li>• Time-saving load posting process</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">For Providers</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Increased visibility and business opportunities</li>
                    <li>• Direct connection with potential clients</li>
                    <li>• Easy profile management and service showcase</li>
                    <li>• Streamlined inquiry and booking process</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Market Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">90%</div>
                  <p className="text-muted-foreground">of India's logistics sector is unorganized</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">₹427B</div>
                  <p className="text-muted-foreground">logistics market size in 2024</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">63%</div>
                  <p className="text-muted-foreground">of logistics spend is spot demand</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Team */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Our Team</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Moving Bharat is built by a team of logistics industry experts, technology professionals,
                and entrepreneurs who understand the challenges of India's logistics sector.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Industry Expertise</h4>
                  <p className="text-sm text-muted-foreground">
                    Our team brings decades of experience in logistics, supply chain management,
                    and transportation across India.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Technology Focus</h4>
                  <p className="text-sm text-muted-foreground">
                    We leverage modern web technologies to create solutions that are simple,
                    reliable, and accessible to all users.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center bg-primary text-primary-foreground rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">
              Ready to Fast Forward Your Logistics Business?
            </h2>
            <p className="mb-6 opacity-90">
              Join thousands of shippers and providers already using Moving Bharat
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/auth/register">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>

          <div className="text-center mt-8 pt-8 border-t">
            <p className="text-muted-foreground mb-4">
              Have questions? Reach out to us at{" "}
              <a href="mailto:info@movingbharat.com" className="text-primary hover:underline">
                info@movingbharat.com
              </a>
            </p>
            <Button asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
