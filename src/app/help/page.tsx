/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Truck, HelpCircle, MessageCircle, FileText, Users, Smartphone, Shield, Search, Plus } from "lucide-react";

export default function HelpPage() {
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
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Help Center
            </h1>
            <p className="text-muted-foreground">
              Find answers to common questions and learn how to use Moving Bharat effectively
            </p>
          </div>

          {/* Quick Start Guide */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-6 h-6 text-primary" />
                <span>Quick Start Guide</span>
              </CardTitle>
              <CardDescription>
                Get started with Moving Bharat in just a few simple steps
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Create Your Account</h4>
                      <p className="text-sm text-muted-foreground">
                        Sign up with your phone number and choose whether you're a shipper or provider
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Complete Your Profile</h4>
                      <p className="text-sm text-muted-foreground">
                        Add your company details, location, and services (for providers)
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Start Using the Platform</h4>
                      <p className="text-sm text-muted-foreground">
                        Post loads or browse available shipments and connect via WhatsApp
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Manage Your Business</h4>
                      <p className="text-sm text-muted-foreground">
                        Track your listings, respond to inquiries, and grow your network
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Categories */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* For Shippers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>For Shippers</span>
                </CardTitle>
                <CardDescription>
                  Everything you need to know about posting and managing loads
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Posting Loads</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• How to create a load listing</li>
                    <li>• What information to include</li>
                    <li>• Setting requirements and preferences</li>
                    <li>• Managing multiple listings</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Finding Providers</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Browsing available providers</li>
                    <li>• Using filters and search</li>
                    <li>• Contacting providers via WhatsApp</li>
                    <li>• Evaluating provider profiles</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* For Providers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Truck className="w-5 h-5 text-primary" />
                  <span>For Providers</span>
                </CardTitle>
                <CardDescription>
                  Learn how to find loads and grow your business
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Finding Loads</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Searching and filtering listings</li>
                    <li>• Understanding load requirements</li>
                    <li>• Contacting shippers</li>
                    <li>• Negotiating terms</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Profile Management</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Setting up your company profile</li>
                    <li>• Adding services and capabilities</li>
                    <li>• Managing your contact information</li>
                    <li>• Building your reputation</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Common Questions */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2">How do I post a load listing?</h4>
                <p className="text-muted-foreground">
                  Click the "Post Load" button from the listings page. Fill in your cargo details including
                  origin, destination, cargo type, weight, timeline, and any special requirements. Your listing
                  will be immediately visible to all logistics providers.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">How does the WhatsApp integration work?</h4>
                <p className="text-muted-foreground">
                  Click the "Connect" button on any listing to open WhatsApp with a pre-filled message
                  containing the listing details. This makes it easy to start conversations with shippers or providers
                  about specific loads or services.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Is my information secure?</h4>
                <p className="text-muted-foreground">
                  Yes, we take data security seriously. We comply with the Digital Personal Data Protection Act (DPDP Act)
                  and follow industry best practices. Your personal and business information is encrypted and stored securely.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">How much does it cost to use Moving Bharat?</h4>
                <p className="text-muted-foreground">
                  Registration and basic usage are completely free. You can post loads, browse listings, and connect
                  with other users at no cost. We may introduce premium features in the future, but core functionality
                  will always remain free.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Can I edit or delete my listings?</h4>
                <p className="text-muted-foreground">
                  Yes, you can edit or delete your listings at any time. Simply go to your listings page and use the
                  management options available for each listing you've posted.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">What should I include in my load description?</h4>
                <p className="text-muted-foreground">
                  Be specific about your cargo type, dimensions, special handling requirements, urgency, and any
                  other details that would help providers understand your needs and provide accurate quotes.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Platform Features */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Smartphone className="w-5 h-5 text-primary" />
                <span>Platform Features</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Search className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">Smart Search</h4>
                  <p className="text-sm text-muted-foreground">
                    Find exactly what you're looking for with advanced filters and search options
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">Instant Communication</h4>
                  <p className="text-sm text-muted-foreground">
                    Connect directly via WhatsApp with pre-filled messages for quick responses
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">Secure & Private</h4>
                  <p className="text-sm text-muted-foreground">
                    Your data is protected with industry-standard security and privacy measures
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Getting Help */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Need More Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Can't find what you're looking for? Our support team is here to help you succeed on Moving Bharat.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">Contact Support</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Email: support@movingbharat.com</li>
                    <li>• Phone: +91 98765 43210</li>
                    <li>• Response time: Within 24 hours</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold">Business Hours</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Monday - Friday: 9:00 AM - 6:00 PM IST</li>
                    <li>• Saturday: 9:00 AM - 2:00 PM IST</li>
                    <li>• Sunday: Closed</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resources */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Additional Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Documentation</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <Link href="/terms" className="text-primary hover:underline">
                        Terms of Service
                      </Link>
                    </li>
                    <li>
                      <Link href="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link href="/about" className="text-primary hover:underline">
                        About Moving Bharat
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Best Practices</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Writing effective load descriptions</li>
                    <li>• Setting competitive pricing</li>
                    <li>• Building your professional profile</li>
                    <li>• Managing customer relationships</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Still need help?{" "}
              <Link href="/contact" className="text-primary hover:underline">
                Contact our support team
              </Link>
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
