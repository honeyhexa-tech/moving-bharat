/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Truck, MapPin, Weight, Calendar, CheckCircle, AlertCircle } from "lucide-react";

const createListingSchema = z.object({
  origin: z.string().min(2, "Origin location is required"),
  destination: z.string().min(2, "Destination location is required"),
  cargoType: z.string().min(2, "Cargo type is required"),
  weight: z.number().min(1, "Weight must be greater than 0"),
  timeline: z.enum(["spot", "contract"], { message: "Please select a timeline" }),
  description: z.string().min(10, "Description must be at least 10 characters"),
  requirements: z.string().optional(),
});

type CreateListingForm = z.infer<typeof createListingSchema>;

const commonCargoTypes = [
  "Electronics",
  "Textiles",
  "Automotive Parts",
  "Pharmaceuticals",
  "Food & Beverages",
  "Chemicals",
  "Machinery",
  "Construction Materials",
  "FMCG",
  "Agricultural Products",
  "Furniture",
  "Apparel",
  "Books & Stationery",
  "Other"
];

export default function CreateListingPage() {
  const router = useRouter();
  const [step, setStep] = useState<"form" | "preview" | "success">("form");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    getValues
  } = useForm<CreateListingForm>({
    resolver: zodResolver(createListingSchema),
  });

  const watchedValues = watch();

  const onSubmit = async (data: CreateListingForm) => {
    setIsLoading(true);
    try {
      // For demo purposes, we'll simulate listing creation
      // In production, this would call Supabase to create the listing
      console.log("Creating listing:", data);
      setStep("preview");
    } catch (error) {
      console.error("Error creating listing:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setStep("success");
    } catch (error) {
      console.error("Error confirming listing:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (step === "preview") {
    const formData = getValues();
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-white/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/listings" className="flex items-center space-x-2">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Listings</span>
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
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Preview Your Listing
              </h1>
              <p className="text-muted-foreground">
                Review your load details before posting
              </p>
            </div>

            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant={formData.timeline === 'spot' ? 'default' : 'secondary'}>
                    {formData.timeline === 'spot' ? 'Spot Load' : 'Contract Load'}
                  </Badge>
                  <Badge variant="outline">{formData.cargoType}</Badge>
                </div>
                <CardTitle className="text-lg">
                  {formData.origin} → {formData.destination}
                </CardTitle>
                <CardDescription className="text-base">
                  {formData.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">From</p>
                        <p className="text-sm text-muted-foreground">{formData.origin}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">To</p>
                        <p className="text-sm text-muted-foreground">{formData.destination}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Weight className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Weight</p>
                      <p className="text-sm text-muted-foreground">{formData.weight.toLocaleString()} kg</p>
                    </div>
                  </div>

                  {formData.requirements && (
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <p className="text-sm">
                        <strong>Requirements:</strong> {formData.requirements}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep("form")}
                className="flex-1"
              >
                Edit Details
              </Button>
              <Button
                onClick={handleConfirm}
                disabled={isLoading}
                className="flex-1"
              >
                {isLoading ? "Posting..." : "Post Listing"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-green-600">Listing Posted Successfully!</CardTitle>
            <CardDescription>
              Your load listing is now live and visible to logistics providers.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              Providers can now see your listing and contact you via WhatsApp for quotes and bookings.
            </p>
            <div className="flex flex-col gap-2">
              <Button asChild>
                <Link href="/listings">View All Listings</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/listings/create">Post Another Load</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/listings" className="flex items-center space-x-2">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Listings</span>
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
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Post a New Load
            </h1>
            <p className="text-muted-foreground">
              Fill in the details to connect with logistics providers
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Load Details</CardTitle>
              <CardDescription>
                Provide accurate information to attract the right logistics partners
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Route Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="origin">Origin *</Label>
                    <Input
                      id="origin"
                      placeholder="City, State (e.g., Mumbai, Maharashtra)"
                      {...register("origin")}
                    />
                    {errors.origin && (
                      <p className="text-sm text-destructive">{errors.origin.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="destination">Destination *</Label>
                    <Input
                      id="destination"
                      placeholder="City, State (e.g., Delhi, NCR)"
                      {...register("destination")}
                    />
                    {errors.destination && (
                      <p className="text-sm text-destructive">{errors.destination.message}</p>
                    )}
                  </div>
                </div>

                {/* Cargo Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cargoType">Cargo Type *</Label>
                    <Select onValueChange={(value) => setValue("cargoType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select cargo type" />
                      </SelectTrigger>
                      <SelectContent>
                        {commonCargoTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.cargoType && (
                      <p className="text-sm text-destructive">{errors.cargoType.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg) *</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder="5000"
                      {...register("weight", { valueAsNumber: true })}
                    />
                    {errors.weight && (
                      <p className="text-sm text-destructive">{errors.weight.message}</p>
                    )}
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-2">
                  <Label>Timeline *</Label>
                  <Select onValueChange={(value) => setValue("timeline", value as "spot" | "contract")}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timeline" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="spot">
                        <div className="flex items-center space-x-2">
                          <Badge variant="default">Spot Load</Badge>
                          <span>One-time shipment, immediate requirement</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="contract">
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary">Contract Load</Badge>
                          <span>Regular/recurring shipment</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.timeline && (
                    <p className="text-sm text-destructive">{errors.timeline.message}</p>
                  )}
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your cargo, any special handling requirements, urgency, etc."
                    rows={4}
                    {...register("description")}
                  />
                  {errors.description && (
                    <p className="text-sm text-destructive">{errors.description.message}</p>
                  )}
                </div>

                {/* Requirements */}
                <div className="space-y-2">
                  <Label htmlFor="requirements">Special Requirements (Optional)</Label>
                  <Textarea
                    id="requirements"
                    placeholder="e.g., Temperature controlled vehicle, hazardous material handling, insurance requirements, etc."
                    rows={3}
                    {...register("requirements")}
                  />
                </div>

                {/* Info Alert */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <p className="font-medium mb-1">What happens next?</p>
                      <ul className="list-disc list-inside space-y-1 text-blue-700">
                        <li>Your listing will be visible to all logistics providers</li>
                        <li>Providers can contact you directly via WhatsApp</li>
                        <li>You'll receive notifications for new inquiries</li>
                        <li>You can manage and edit your listings anytime</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creating Listing..." : "Preview Listing"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground">
              Need help? Check our{" "}
              <Link href="/help" className="text-primary hover:underline">
                posting guidelines
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
