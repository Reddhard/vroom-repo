import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockRides, mockUsers } from "@/lib/mock-data";
import { Ride } from "@/lib/types";
import { format } from "date-fns";
import { ArrowRight, Calendar, Edit, Star, Users } from "lucide-react";

const user = mockUsers[0]; // Using a mock user
const userRides = mockRides.filter(ride => ride.driver.id === user.id);
const userInitials = user.name.split(' ').map(n => n[0]).join('');

const RideHistoryItem = ({ride}: {ride: Ride}) => (
    <div className="flex items-center justify-between p-4 border-b">
        <div className="flex-1">
            <div className="flex items-center gap-2 font-medium">
                <span>{ride.origin}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground"/>
                <span>{ride.destination}</span>
            </div>
            <div className="text-sm text-muted-foreground flex items-center gap-4 mt-1">
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4"/> {format(ride.departureTime, 'PP')}</span>
                <span className="flex items-center gap-1.5"><Users className="h-4 w-4"/> {ride.availableSeats} seats</span>
            </div>
        </div>
        <Button variant="outline" size="sm">View Details</Button>
    </div>
);


export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-4xl py-12">
        <Card>
            <CardHeader className="relative items-center justify-center text-center space-y-4 bg-muted/30 p-8">
                <Avatar className="w-24 h-24 border-4 border-background shadow-md">
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback className="text-3xl">{userInitials}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-3xl font-headline">{user.name}</CardTitle>
                    <CardDescription className="flex items-center justify-center gap-2 mt-1">
                        <Star className="h-5 w-5 fill-primary text-primary" />
                        <span className="text-lg font-semibold">{user.avgRating.toFixed(1)}</span>
                        <span>({user.totalReviews} reviews)</span>
                    </CardDescription>
                </div>
                 <Button variant="outline" size="icon" className="absolute top-4 right-4">
                    <Edit className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="rides" className="mt-6">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="rides">My Rides</TabsTrigger>
                        <TabsTrigger value="reviews">Reviews</TabsTrigger>
                        <TabsTrigger value="settings">Settings</TabsTrigger>
                    </TabsList>
                    <TabsContent value="rides" className="mt-6">
                        <h3 className="font-semibold mb-2">Upcoming Rides</h3>
                        {userRides.length > 0 ? (
                            <div className="rounded-lg border">
                                {userRides.map(ride => <RideHistoryItem key={ride.id} ride={ride} />)}
                            </div>
                        ) : (
                            <p className="text-muted-foreground text-center p-8">You have no upcoming rides.</p>
                        )}
                    </TabsContent>
                    <TabsContent value="reviews" className="mt-6">
                        <div className="text-muted-foreground text-center p-8">No reviews to show yet.</div>
                    </TabsContent>
                    <TabsContent value="settings" className="mt-6">
                        <div className="grid gap-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Name</Label>
                                    <Input id="name" defaultValue={user.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" defaultValue="alex@example.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" type="tel" placeholder="Add your phone number" />
                            </div>
                            <div className="space-y-2">
                                <Label>ID Verification</Label>
                                <Card className="bg-background">
                                    <CardContent className="p-4 flex items-center justify-between">
                                        <p className="text-sm text-muted-foreground">Verify your NID or institutional ID to build trust.</p>
                                        <Button variant="outline">Verify Now</Button>
                                    </CardContent>
                                </Card>
                            </div>
                            <div className="flex justify-end">
                                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Save Changes</Button>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    </div>
  )
}
