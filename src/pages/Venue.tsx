import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Image as ImageIcon, Info } from "lucide-react";

// Hardcoded venue data as per user request
const VENUES_LIST = [
  {
    id: 1,
    name: "Ground 1 (The Wonderland)",
    address: "K. S. Rangasamy College of Technology, Tiruchengode",
    description: "The ground is located approximately 500 meters from the main block",
    mapLink: "https://maps.app.goo.gl/ev8gUyMmfSHt4EDg8",
  },
  {
    id: 2,
    name: "Ground 2: SPB Colony School Ground",
    address: "Pallipalayam",
    description: "The ground is located approximately 5.9 km from the main block",
    mapLink: "https://maps.app.goo.gl/ULEjsVbMCuAkkM36A",
  },
  {
    id: 3,
    name: "Ground 3: Bharath Polytechnic Ground",
    address: "Manickkapalayam",
    description: "The ground is located approximately 26.3 km from the main block",
    mapLink: "https://maps.app.goo.gl/asdvPGDPNAstZVjj9",
  },
  {
    id: 4,
    name: "Ground 4: Sri Shanmuga Ground",
    address: "Sankari",
    description: "The ground is located approximately 14.8 km from the main block",
    mapLink: "https://maps.app.goo.gl/MPta8i1yfbDPeu858",
  },
  {
    id: 5,
    name: "Ground 5: Sengunthar Engineering College",
    address: "Tiruchengode",
    description: "The ground is located approximately 15.5 km from the main block",
    mapLink: "https://maps.app.goo.gl/aoB22aUfqcbkWUYbA",
  },
  {
    id: 6,
    name: "Ground 6: Mahendra Engineering College",
    address: "Mallasamutharam",
    description: "The ground is located approximately 28.5 km from the main block",
    mapLink: "https://maps.app.goo.gl/ZX9KLXG85XnjLVH67",
  },
  {
    id: 7,
    name: "Ground 7: Nandha Engineering College",
    address: "Erode",
    description: "This ground is located approximately 29.6 km from the main block",
    mapLink: "https://maps.app.goo.gl/kJKBVzT2SMS9kbhD7",
  },
  {
    id: 8,
    name: "Ground 8: Kongu Engineering College",
    address: "Perundurai",
    description: "This ground is located approximately 29.7 km from the main block",
    mapLink: "https://maps.app.goo.gl/CerhKfHPQxQ7TCzq9",
  },
  {
    id: 9,
    name: "Reserve Ground 1: Erode Sengunthar Engineering College",
    address: "Thudupathy",
    description: "This ground is located approximately 38.7 km from the main block",
    mapLink: "https://maps.app.goo.gl/iDhasKXwAL3wnjxr5",
  },
];

const Venue = () => {
  // Venue Data State - Fetch from local storage if available, else use hardcoded list
  // Note: Only Admins can update this via the Admin Panel. Here we just read it.
  const [venues] = useState<any[]>(() => {
    const saved = localStorage.getItem('venues_data');
    return saved ? JSON.parse(saved) : VENUES_LIST;
  });

  // Image State - Read-only
  const [venueImages] = useState<Record<number, string>>(() => {
    const saved = localStorage.getItem('venue_images');
    return saved ? JSON.parse(saved) : {};
  });

  return (
    <AppLayout>
      <div className="p-4 space-y-8 pb-20">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">Venue Details</h1>
        </div>

        <Card className="p-5 bg-primary/5 border border-primary/20 backdrop-blur-sm rounded-xl mb-6">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
            <div className="space-y-2">
              <h3 className="font-bold text-lg text-foreground">Venue Instructions</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm text-foreground/80">
                <li>Matches are to be played on matting wickets only.</li>
                <li>Teams are required to report to their respective sessions at least 45 minutes before the scheduled start time.</li>
                <li>Transportation from the accommodation venue to the match ground will be provided free of cost.</li>
              </ul>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          {venues.map((venue) => (
            <Card key={venue.id} className="glass-card overflow-hidden group hover:border-primary/50 transition-all duration-300 relative">

              {/* Photo Area */}
              <div className="w-full h-48 bg-secondary/5 border-b border-border/50 flex flex-col items-center justify-center text-muted-foreground relative">
                {venueImages[venue.id] ? (
                  <img
                    src={venueImages[venue.id]}
                    alt={venue.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <ImageIcon className="h-10 w-10 mb-2 opacity-50" />
                    <span className="text-sm font-medium flex items-center gap-2">
                      Photo not available
                    </span>
                  </>
                )}
              </div>

              <div className="p-4 relative">
                <h2 className="text-lg font-bold text-foreground mb-1 font-serif pr-2">
                  {venue.name}
                </h2>

                {/* Description if available */}
                {venue.description && (
                  <p className="text-lg text-foreground/90 mb-2 font-serif px-1">
                    {venue.description}
                  </p>
                )}

                <div className="flex items-start gap-2 text-sm text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>{venue.address}</span>
                </div>

                <Button className="w-full bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/20" asChild>
                  <a href={venue.mapLink} target="_blank" rel="noopener noreferrer">
                    <Navigation className="h-4 w-4 mr-2" />
                    Open in Google Maps
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default Venue;
