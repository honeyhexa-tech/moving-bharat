"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Truck,
  MapPin,
  Weight,
  Calendar,
  MessageCircle,
  Search,
  Filter,
  Plus,
  Clock,
  Package
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Database } from "@/lib/database.types";

type Listing = Database['public']['Tables']['listings']['Row'] & {
  profiles?: Database['public']['Tables']['profiles']['Row'];
};

const mockListings: Listing[] = [
  {
    id: "1",
    shipper_id: "550e8400-e29b-41d4-a716-446655440001",
    origin: "Mumbai, Maharashtra",
    destination: "Delhi, NCR",
    cargo_type: "Electronics",
    weight: 5000,
    timeline: "spot",
    description: "Urgent delivery of electronic components",
    requirements: "Temperature controlled vehicle required",
    created_at: "2025-01-20T10:00:00Z",
    updated_at: "2025-01-20T10:00:00Z",
    profiles: {
      user_id: "550e8400-e29b-41d4-a716-446655440001",
      gst: "22AAAAA0000A1Z5",
      location: "Mumbai, Maharashtra",
      services: ["Full Truck Load", "Part Load"],
      whatsapp_number: "+919876543210",
      company_name: "ABC Logistics Pvt Ltd",
      created_at: "2025-01-20T10:00:00Z",
      updated_at: "2025-01-20T10:00:00Z"
    }
  },
  {
    id: "2",
    shipper_id: "550e8400-e29b-41d4-a716-446655440003",
    origin: "Bangalore, Karnataka",
    destination: "Chennai, Tamil Nadu",
    cargo_type: "Textiles",
    weight: 3000,
    timeline: "contract",
    description: "Monthly textile shipment",
    requirements: "Covered vehicle preferred",
    created_at: "2025-01-19T14:30:00Z",
    updated_at: "2025-01-19T14:30:00Z",
    profiles: {
      user_id: "550e8400-e29b-41d4-a716-446655440003",
      gst: "19CCCCC0000C1Z5",
      location: "Bangalore, Karnataka",
      services: ["Express Delivery", "Cold Chain"],
      whatsapp_number: "+919876543212",
      company_name: "Fast Forward Cargo",
      created_at: "2025-01-19T14:30:00Z",
      updated_at: "2025-01-19T14:30:00Z"
    }
  },
  {
    id: "3",
    shipper_id: "550e8400-e29b-41d4-a716-446655440001",
    origin: "Pune, Maharashtra",
    destination: "Hyderabad, Telangana",
    cargo_type: "Automotive Parts",
    weight: 8000,
    timeline: "spot",
    description: "Automotive components delivery",
    requirements: "Heavy duty vehicle required",
    created_at: "2025-01-18T09:15:00Z",
    updated_at: "2025-01-18T09:15:00Z",
    profiles: {
      user_id: "550e8400-e29b-41d4-a716-446655440001",
      gst: "22AAAAA0000A1Z5",
      location: "Mumbai, Maharashtra",
      services: ["Full Truck Load", "Part Load"],
      whatsapp_number: "+919876543210",
      company_name: "ABC Logistics Pvt Ltd",
      created_at: "2025-01-18T09:15:00Z",
      updated_at: "2025-01-18T09:15:00Z"
    }
  }
];

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>(mockListings);
  const [filteredListings, setFilteredListings] = useState<Listing[]>(mockListings);
  const [searchTerm, setSearchTerm] = useState("");
  const [cargoFilter, setCargoFilter] = useState("all");
  const [timelineFilter, setTimelineFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let filtered = listings;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(listing =>
        listing.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.cargo_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Cargo type filter
    if (cargoFilter !== "all") {
      filtered = filtered.filter(listing => listing.cargo_type === cargoFilter);
    }

    // Timeline filter
    if (timelineFilter !== "all") {
      filtered = filtered.filter(listing => listing.timeline === timelineFilter);
    }

    setFilteredListings(filtered);
  }, [listings, searchTerm, cargoFilter, timelineFilter]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getWhatsAppUrl = (phone: string, message: string) => {
    const encodedMessage = encodeURIComponent(message);
    // Try WhatsApp app first, fallback to web
    return `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
  };

  const getUniqueCargoTypes = () => {
    const types = [...new Set(listings.map(listing => listing.cargo_type))];
    return types.sort();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Truck className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">Moving <span className="text-foreground">Bharat</span></h1>
              <p className="text-xs text-muted-foreground">Fast Forward Freight</p>
            </div>
          </Link>

          <div className="flex items-center space-x-4">
            <Button asChild>
              <Link href="/listings/create">
                <Plus className="w-4 h-4 mr-2" />
                Post Load
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/auth/register">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Available Loads
          </h1>
          <p className="text-muted-foreground">
            Browse and connect with shippers looking for logistics services
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by origin, destination, cargo type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={cargoFilter} onValueChange={setCargoFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Cargo Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cargo Types</SelectItem>
                  {getUniqueCargoTypes().map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={timelineFilter} onValueChange={setTimelineFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Timeline" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="spot">Spot</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {filteredListings.length} of {listings.length} loads
          </p>
        </div>

        {/* Listings Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading listings...</p>
            </div>
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No listings found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or check back later for new listings.
            </p>
            <Button asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredListings.map((listing) => (
              <Card key={listing.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={listing.timeline === 'spot' ? 'default' : 'secondary'}>
                          {listing.timeline === 'spot' ? 'Spot Load' : 'Contract Load'}
                        </Badge>
                        <Badge variant="outline">{listing.cargo_type}</Badge>
                      </div>
                      <CardTitle className="text-lg mb-2">
                        {listing.origin} → {listing.destination}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {listing.description}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {listing.weight.toLocaleString()} kg
                      </div>
                      <div className="text-sm text-muted-foreground">Weight</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Route Information */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">From</p>
                          <p className="text-sm text-muted-foreground">{listing.origin}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">To</p>
                          <p className="text-sm text-muted-foreground">{listing.destination}</p>
                        </div>
                      </div>
                    </div>

                    {/* Requirements */}
                    {listing.requirements && (
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <p className="text-sm">
                          <strong>Requirements:</strong> {listing.requirements}
                        </p>
                      </div>
                    )}

                    {/* Shipper Information */}
                    {listing.profiles && (
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center space-x-3">
                          <Avatar>
                            <AvatarImage src="" />
                            <AvatarFallback>
                              {listing.profiles.company_name?.charAt(0) || 'U'}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{listing.profiles.company_name}</p>
                            <p className="text-sm text-muted-foreground">
                              {listing.profiles.location}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">
                              Posted {formatDate(listing.created_at)}
                            </p>
                          </div>
                          <Button
                            asChild
                            size="sm"
                          >
                            <a
                              href={getWhatsAppUrl(
                                listing.profiles.whatsapp_number,
                                `Hi! I'm interested in your load listing from ${listing.origin} to ${listing.destination} for ${listing.cargo_type} (${listing.weight}kg). Can we discuss the details?`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Connect
                            </a>
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Load More Button (for future pagination) */}
        {filteredListings.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline" disabled>
              Load More Listings
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
