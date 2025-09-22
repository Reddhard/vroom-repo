"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { CalendarIcon, Car, DollarSign, MapPin, Users } from "lucide-react"
import { format } from "date-fns"
import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"

export default function PostRidePage() {
    const [date, setDate] = useState<Date>()

  return (
    <div className="bg-muted/20">
      <div className="container mx-auto max-w-3xl py-12">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <Car className="mx-auto h-12 w-12 text-primary" />
            <CardTitle className="font-headline text-3xl mt-2">Share Your Ride</CardTitle>
            <CardDescription className="text-lg">
              Fill in the details below to offer a ride and earn money.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form>
              <div className="grid w-full items-center gap-8">
                
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg border-b pb-2 flex items-center gap-2"><MapPin className="h-5 w-5 text-primary"/> Route Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1.5">
                        <Label htmlFor="origin">Origin</Label>
                        <Input id="origin" placeholder="e.g., Dhaka" />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                        <Label htmlFor="destination">Destination</Label>
                        <Input id="destination" placeholder="e.g., Chittagong" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg border-b pb-2 flex items-center gap-2"><CalendarIcon className="h-5 w-5 text-primary"/> Schedule</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1.5">
                        <Label htmlFor="date">Departure Date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                )}
                                >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="flex flex-col space-y-1.5">
                        <Label htmlFor="time">Departure Time</Label>
                        <Input id="time" type="time" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg border-b pb-2 flex items-center gap-2"><Users className="h-5 w-5 text-primary"/> Ride Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1.5">
                        <Label htmlFor="seats">Available Seats</Label>
                        <Input id="seats" type="number" min="1" placeholder="e.g., 3" />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                        <Label htmlFor="price">Price per Seat (BDT)</Label>
                        <Input id="price" type="number" placeholder="e.g., 1200" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">Additional Information (optional)</Label>
                    <Textarea id="description" placeholder="e.g., luggage allowance, music preference, etc." />
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-end p-6">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground w-full md:w-auto">
              <DollarSign className="mr-2 h-5 w-5"/> Post Ride & Earn
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}