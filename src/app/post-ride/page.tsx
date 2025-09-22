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
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { useState } from "react"

export default function PostRidePage() {
    const [date, setDate] = useState<Date>()

  return (
    <div className="container mx-auto max-w-2xl py-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Post a New Ride</CardTitle>
          <CardDescription>
            Fill in the details below to offer a ride to other users.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid w-full items-center gap-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="origin">Origin</Label>
                    <Input id="origin" placeholder="e.g., Dhaka" />
                </div>
                 <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="destination">Destination</Label>
                    <Input id="destination" placeholder="e.g., Chittagong" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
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
              <div className="grid grid-cols-2 gap-4">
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
          </form>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Post Ride</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
