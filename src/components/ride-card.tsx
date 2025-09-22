"use client";

import { format } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Calendar, Clock, DollarSign, MapPin, Star, Users, ArrowRight } from "lucide-react";
import { Ride } from "@/lib/types";
import { useNotification } from "@/context/notification-context";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

interface RideCardProps {
  ride: Ride;
}

export function RideCard({ ride }: RideCardProps) {
  const { triggerRideUpdateNotification } = useNotification();
  const { toast } = useToast();

  const handleBooking = async () => {
    toast({
        title: "Booking Confirmed!",
        description: "Your seat has been reserved.",
    });
    // Simulate a delay for driver assignment
    setTimeout(() => {
        triggerRideUpdateNotification(ride, "driver assigned");
        toast({
            title: "Driver Assigned!",
            description: "Check your notifications for details.",
        });
    }, 3000);
  };
  
  const userInitials = ride.driver.name.split(' ').map(n => n[0]).join('');

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-xl">
      <CardHeader className="flex flex-row items-center gap-4 bg-muted/30 p-4">
        <Avatar className="h-12 w-12 border-2 border-primary">
          <AvatarImage src={ride.driver.avatarUrl} alt={ride.driver.name} />
          <AvatarFallback>{userInitials}</AvatarFallback>
        </Avatar>
        <div className="grid gap-0.5">
          <CardTitle className="text-lg">{ride.driver.name}</CardTitle>
          <CardDescription className="flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="font-semibold">{ride.driver.avgRating.toFixed(1)}</span>
            <span className="text-xs">({ride.driver.totalReviews} reviews)</span>
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="mb-4 flex items-center justify-between text-lg font-semibold">
            <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary"/>
                <span>{ride.origin}</span>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground"/>
            <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary"/>
                <span>{ride.destination}</span>
            </div>
        </div>
        <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4"/>
                <span>{format(ride.departureTime, 'PPP')}</span>
            </div>
            <div className="flex items-center gap-3">
                <Clock className="h-4 w-4"/>
                <span>{format(ride.departureTime, 'p')}</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-muted/30 p-4">
        <div className="flex flex-col">
            <div className="flex items-center gap-2 font-bold text-lg">
                <DollarSign className="h-5 w-5 text-accent"/>
                <span>{ride.price}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4"/>
                <span>{ride.availableSeats} seats left</span>
            </div>
        </div>
        
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Book Now</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Your Booking</AlertDialogTitle>
              <AlertDialogDescription>
                You are about to book a ride from {ride.origin} to {ride.destination} with {ride.driver.name} for BDT {ride.price}.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleBooking} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Confirm & Pay
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

      </CardFooter>
    </Card>
  );
}
