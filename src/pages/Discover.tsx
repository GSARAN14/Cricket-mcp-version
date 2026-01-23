import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Navigation } from "lucide-react";

// Places data array
const places = [
    {
        id: 1,
        name: "Arulmigu Thiru Ardhanareeswarar Temple",
        location: "9VFX+36 Tiruchengode, Tamil Nadu",
        image: "/ardhanareeswarar_temple.png",
        timings: "Morning: 6:00 AM – 2:00 PM\nEvening: 3:00 PM – 7:00 PM",
        description: "Ascend 1,206 steps to witness a marvel of ancient Dravidian engineering and spirituality. This sacred hill temple is dedicated to Lord Shiva in his Ardhanareeswarar form, a unique manifestation representing the indivisible union of Shiva (the male principle) and Shakti (the female principle), symbolizing the essential equality of the sexes. One of the 64 manifestations of Shiva, the temple is renowned not just for its spiritual significance but for its architectural grandeur. The main deity is a 6-foot monolithic idol crafted from 'Navabashanam', a mystic amalgam of nine poisonous substances, believed to have medicinal properties. The hill itself, Nagagiri due to its serpentine shape, offers panoramic views of the surrounding town, making the climb a spiritually uplifting and visually rewarding experience.",
        mapLink: "https://www.google.com/maps/search/?api=1&query=9VFX%2B36+Tiruchengode%2C+Tamil+Nadu"
    },
    {
        id: 2,
        name: "Kodiveri Dam & Waterfalls",
        location: "F7FW+6HC Oddarpalayam, Tamil Nadu",
        image: "/kodiveri_dam.png",
        timings: "Daily: 8:00 AM – 6:00 PM",
        description: "Experience the soothing roar of the Bhavani River at the Kodiveri Dam, a historic irrigation check dam constructed by the Maharaja of Mysore in the 17th century. Located about 15 km from Gobichettipalayam, this scenic spot features stunning waterfalls where the river cascades over the dam wall, creating a natural water park effect. It offers a refreshing retreat with opportunities for coracle rides, allowing you to drift gently on the calm waters. The area is perfect for riverside picnics, and visitors can enjoy locally caught fresh fish, fried to perfection at nearby stalls. It is an ideal spot to unwind and connect with nature, best visited when the water flow is moderate for a safe and enjoyable experience.",
        mapLink: "https://www.google.com/maps/search/?api=1&query=F7FW%2B6HC+Oddarpalayam%2C+Tamil+Nadu"
    },
    {
        id: 3,
        name: "Yercaud Hill Station",
        location: "Salem District, Tamil Nadu",
        image: "/yercaud.jpg",
        timings: "Always Open",
        description: "Nestled in the Shevaroy Hills of the Eastern Ghats, Yercaud is a jewel of the South, often referred to as the 'Ooty of the Poor' for its affordability and charm. Known for its vast coffee plantations and orange groves, it offers a cool, misty climate year-round. Key attractions include the emerald Yercaud Lake, where you can enjoy a peaceful boat ride, and Lady's Seat, which offers a breathtaking panoramic view of the plains below, especially at night when Salem city lights up like a carpet of jewels. The botanical abundance of the Orchidarium and the Rose Garden adds to its allure. It's a perfect getaway for those seeking tranquility amidst nature's lap, located just an hour's drive from Salem.",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Yercaud+Tamil+Nadu"
    },
    {
        id: 4,
        name: "Bhavani Kooduthurai",
        location: "Bhavani, Erode, Tamil Nadu",
        image: "/bhavani_kooduthurai.jpg",
        timings: "Morning: 6:00 AM – 1:00 PM\nEvening: 4:00 PM – 8:00 PM",
        description: "Visit the sacred Sangameswarar Temple in Bhavani, situated at the confluence of three rivers: the Bhavani, the Cauvery, and the invisible underground Amudha River. This spiritual site is often called the 'Triveni Sangam of the South' and holds immense religious importance. The temple is an architectural masterpiece with a high tower and intricate carvings. Devotees flock here to perform rituals and take a holy dip in the river confluence, which is believed to wash away sins. The serene atmosphere by the riverside, coupled with the chanting of hymns, provides a deeply meditative experience.",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Bhavani+Kooduthurai"
    },
    {
        id: 5,
        name: "Namakkal Anjaneyar Temple",
        location: "Namakkal, Tamil Nadu",
        image: "/namakkal_anjaneyar.jpg",
        timings: "Morning: 6:30 AM – 1:00 PM\nEvening: 4:30 PM – 9:00 PM",
        description: "Witness the awe-inspiring grandeur of the Namakkal Anjaneyar Temple, home to a colossal 18-foot tall statue of Lord Hanuman. Carved from a single stone, this magnificent idol stands open to the sky, without a roof, symbolizing the deity's infinite devotion and power, as well as his growth that cannot be contained. The statue faces the Narasimha Swamy temple nearby, depicting Hanuman in a worshipful posture. The temple's unique architecture and the statue's imposing presence make it a must-visit spiritual landmark, drawing devotees from far and wide who come to offer garlands and seek blessings for strength and courage.",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Namakkal+Anjaneyar+Temple"
    },
    {
        id: 6,
        name: "VOC Park & Zoo",
        location: "Erode, Tamil Nadu, India",
        image: "/voc_park.jpg",
        timings: "Morning: 9:00 AM – 1:00 PM\nEvening: 3:00 PM – 6:30 PM",
        description: "A popular recreational park and zoo in Erode named after the freedom fighter V.O. Chidambaram Pillai. This sprawling green space features diverse flora and fauna, making it a perfect spot for family outings and nature enthusiasts. The mini zoo houses animals like deer, peacocks, and various birds, delighting children and adults alike. The park also includes a well-maintained garden, a toy train for kids, and walking paths for a refreshing stroll. It serves as a green lung for the city and offers a pleasant escape from the urban hustle.",
        mapLink: "https://www.google.com/maps/search/?api=1&query=VOC+Park+Zoo+Erode+Tamil+Nadu"
    },
    {
        id: 7,
        name: "Vellode Bird Sanctuary",
        location: "Vadamugam Vellode, Tamil Nadu",
        image: "/vellode_bird.jpg",
        timings: "Daily: 9:00 AM – 5:00 PM",
        description: "A serene bird sanctuary spread over 77 acres, Vellode is a paradise for bird watchers and photographers. The sanctuary centers around a large lake that attracts thousands of migratory birds during the season, including pelicans, darters, teals, and pintails. Well-laid pathways and watchtowers allow visitors to get close to the avian visitors without disturbing them. The peaceful environment, filled with the sounds of chirping birds and rustling leaves, offers a tranquil retreat into the wild. It plays a crucial role in the conservation of local and migratory bird species.",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Vellode+Bird+Sanctuary+Vadamugam+Tamil+Nadu"
    },
    {
        id: 8,
        name: "Sathyamangalam Wildlife Sanctuary",
        location: "Erode District, Tamil Nadu",
        image: "/sathyamangalam.jpg",
        timings: "Daily: 6:00 AM – 6:00 PM",
        description: "A significant Tiger Reserve and wildlife sanctuary located at the confluence of the Western and Eastern Ghats. Known for its rich biodiversity, it is home to a thriving population of elephants, tigers, leopards, gaurs, and other wildlife in their natural habitat. The sanctuary's diverse landscape ranges from dry thorn forests to lush tropical evergreen forests. Safari rides offer a thrilling opportunity to spot these majestic creatures in the wild. It is a critical corridor for elephant migration and a biodiversity hotspot that nature lovers must explore.",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Sathyamangalam+Wildlife+Sanctuary+Tamil+Nadu"
    },
    {
        id: 9,
        name: "Bhavanisagar Dam",
        location: "Bhavanisagar, Erode, Tamil Nadu",
        image: "/bhavanisagar_dam.jpg",
        timings: "Daily: 8:30 AM – 5:30 PM",
        description: "One of the world's largest earthen dams constructed across the Bhavani River. This engineering marvel is not just a crucial source of irrigation but also a major tourist attraction. The dam features a beautifully maintained park and garden at its base, which is a popular picnic spot for families. The sight of the massive lush green lawns against the backdrop of the blue reservoir and the distant hills is truly picturesque. Visitors can enjoy a leisurely walk in the park, play areas for children, and the cool breeze from the water.",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Bhavanisagar+Dam+Erode+Tamil+Nadu"
    },
];

const Discover = () => {
    return (
        <AppLayout>
            <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-orange-50 py-12 px-4 md:px-8">
                <div className="max-w-7xl mx-auto space-y-16">
                    
                    {/* Header Section */}
                    <div className="text-center space-y-4 max-w-3xl mx-auto">
                        <div className="flex items-center justify-center gap-3 mb-2">
                             <div className="p-3 bg-indigo-100 rounded-full">
                                <MapPin className="h-8 w-8 text-indigo-600" />
                             </div>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-900 to-indigo-600">
                            Discover the Region
                        </h1>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            The venue is located close to several prominent tourist attractions in and around Tiruchengode, Erode, Salem, and Namakkal districts. We’ve curated a list of must-visit destinations for teams to explore during their leisure time.
                        </p>
                    </div>

                    {/* Places List with Alternating Layout */}
                    <div className="space-y-20">
                        {places.map((place, index) => (
                            <div 
                                key={place.id} 
                                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} bg-white rounded-3xl shadow-xl overflow-hidden border border-indigo-50 group hover:shadow-2xl transition-all duration-500`}
                            >
                                {/* Image Section */}
                                <div className="md:w-1/2 relative overflow-hidden h-80 md:h-auto min-h-[350px]">
                                    <img
                                        src={place.image}
                                        alt={place.name}
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            // Fallback only if local image fails, but we expect local images to exist
                                            if (!target.src.includes("placeholder")) {
                                                console.error(`Failed to load image: ${place.image}`);
                                                // Retain the broken image icon or set a placeholder if absolutely necessary
                                                // target.src = "/placeholder.svg";
                                            }
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                                    <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                         <p className="text-sm font-medium opacity-90 uppercase tracking-wider mb-1">Destination</p>
                                         <h3 className="text-2xl font-bold">{place.name}</h3>
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="p-8 md:p-10 lg:p-12 md:w-1/2 flex flex-col justify-center relative bg-white">
                                    {/* Decorative Blob */}
                                    <div className={`absolute top-0 ${index % 2 === 0 ? 'right-0 rounded-bl-full' : 'left-0 rounded-br-full'} w-32 h-32 bg-indigo-50/50 -z-10`} />

                                    <div className="space-y-6">
                                        <div>
                                            <h2 className="text-3xl font-bold text-gray-900 mb-4">{place.name}</h2>
                                            <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full" />
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-start gap-3">
                                                <MapPin className="h-5 w-5 text-orange-500 mt-1 shrink-0" />
                                                <span className="text-gray-600 font-medium">{place.location}</span>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <Clock className="h-5 w-5 text-indigo-500 mt-1 shrink-0" />
                                                <span className="text-gray-600 whitespace-pre-line">{place.timings}</span>
                                            </div>
                                        </div>

                                        <p className="text-gray-600 leading-relaxed text-base lg:text-lg">
                                            {place.description}
                                        </p>

                                        <div className="pt-4">
                                            <Button
                                                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8 py-6 h-auto text-base shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 transform hover:-translate-y-1"
                                                asChild
                                            >
                                                <a
                                                    href={place.mapLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Navigation className="h-5 w-5 mr-2" />
                                                    Get Directions
                                                </a>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Disclaimer */}
                    <div className="text-center max-w-3xl mx-auto mt-12 p-6 bg-orange-50 rounded-2xl border border-orange-100">
                        <p className="text-gray-600 italic">
                            "Teams are advised to plan visits without affecting match commitments, and any travel outside the venue shall be at the responsibility of the respective Universities."
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default Discover;
