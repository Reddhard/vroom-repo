import { RideCard } from "@/components/ride-card";
import { SearchForm } from "@/components/search-form";
import { mockRides } from "@/lib/mock-data";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12 rounded-xl bg-card p-8 shadow-lg">
        <h1 className="mb-2 text-4xl font-bold tracking-tight text-primary-foreground font-headline" style={{color: 'hsl(var(--primary))'}}>Find your next ride</h1>
        <p className="mb-6 text-muted-foreground">Search for available rides to your destination.</p>
        <SearchForm />
      </div>

      <div>
        <h2 className="mb-6 text-2xl font-bold font-headline">Available Rides</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockRides.map((ride) => (
            <RideCard key={ride.id} ride={ride} />
          ))}
        </div>
      </div>
    </div>
  );
}
