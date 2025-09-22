import { RideCard } from "@/components/ride-card";
import { SearchForm } from "@/components/search-form";
import { mockRides } from "@/lib/mock-data";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="relative h-[560px] w-full">
        <Image
          src="https://picsum.photos/seed/homeHero/1800/600"
          alt="Scenic highway"
          fill
          data-ai-hint="scenic highway"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 mx-auto flex h-full max-w-screen-xl flex-col items-center justify-center px-4 text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl font-headline">
            Your Adventure Awaits
          </h1>
          <p className="mb-8 max-w-3xl text-lg text-gray-300 lg:text-xl">
            Join a community of travelers. Find comfortable, affordable rides or
            offer a seat and save on your journey.
          </p>
          <div className="w-full max-w-4xl">
            <SearchForm />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="mb-8 text-3xl font-bold font-headline text-center">
          Recent Rides
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockRides.map((ride) => (
            <RideCard key={ride.id} ride={ride} />
          ))}
        </div>
      </div>
    </>
  );
}