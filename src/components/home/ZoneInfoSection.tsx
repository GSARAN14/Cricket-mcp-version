import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Users, MapPin, Camera, Star } from "lucide-react";
import southZoneMap from "@/assets/south_zone_map.png";

const ZoneInfoSection = () => {
  return (
    <section className="py-12 px-4 md:px-8 bg-background relative overflow-hidden">
      {/* Top Grid: Map vs Spirit */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Map with Animation */}
        <div className="relative group">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-yellow-500/30">
            <img 
              src={southZoneMap} 
              alt="South Zone Map" 
              className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105"
            />
            {/* Glowing Border Overlay */}
            <div className="absolute inset-0 border-2 border-yellow-400/50 rounded-2xl pointer-events-none" />
            
            {/* Random Moving Lines Animation */}
            <MovingLines />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-yellow-500/20 rounded-full blur-xl animate-pulse" />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-pulse delay-1000" />
        </div>

        {/* Right Side: Spirit Content */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-500 via-orange-500 to-purple-600 bg-clip-text text-transparent mb-4">
              The Spirit of the South Zone
            </h2>
            <Card className="bg-card/50 backdrop-blur-sm border-yellow-500/20 shadow-lg">
              <CardContent className="p-6 text-muted-foreground leading-relaxed">
                In the vibrant visual provided, the dynamic landscape of the South Zone is artistically highlighted. The illustrious states of Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana are showcased, symbolizing the diverse yet united spirit of the participating universities. Through this tournament, a stage is set where geographical boundaries are transcended by the shared passion for cricket, and the finest athletic talent from these regions is brought together in Tiruchengode. The glowing borders in the image are seen as a representation of the burning competitive spirit that is carried by every team.
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Radiant Separator */}
      <div className="max-w-7xl mx-auto my-12 h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />

      {/* Bottom Section: Side-by-Side Panels */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Panel 1: Official Welcome Note */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-card/30 rounded-xl p-6 border border-border/50 hover:border-yellow-500/30 transition-all flex flex-col"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-8 w-1 bg-yellow-500 rounded-full" />
            <h3 className="text-xl font-bold text-foreground">Official Welcome Note</h3>
          </div>
          <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400 mb-3 italic">
            "A Warm Welcome to the South Zone Contingents"
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
            A prestigious and heartfelt welcome is extended to all the university teams arriving from the length and breadth of South India. The hosting privileges are exercised with great pride by Anna University and the K.S. Rangasamy College of Technology. The presence of every player and official is deeply valued. It is hoped that the hospitality of Tamil Nadu is enjoyed and that a memorable experience of camaraderie and competition is found within our campus.
          </p>
        </motion.div>

        {/* Panel 2: Project Vision & Projection (Newly Added for "Projection" and "Explanation") */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-card/30 rounded-xl p-6 border border-border/50 hover:border-purple-500/30 transition-all flex flex-col"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-8 w-1 bg-purple-500 rounded-full" />
            <h3 className="text-xl font-bold text-foreground">Vision & Future Projection</h3>
          </div>
          <p className="text-sm font-medium text-purple-600 dark:text-purple-400 mb-3 italic">
            "Elevating University Cricket"
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
            This tournament serves as a pivotal platform for identifying and nurturing the next generation of cricketing talent. Our projection is not just to host a tournament, but to establish a benchmark for sporting excellence and organizational prowess, setting the stage for future national achievements.
          </p>
          <div className="bg-purple-500/10 p-3 rounded-lg mt-auto">
            <p className="text-xs text-purple-700 dark:text-purple-300">
              <strong>Key Objective:</strong> To foster national integration through sports and provide a professional competitive environment for student-athletes.
            </p>
          </div>
        </motion.div>

        {/* Panel 3: Highlights */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-card/30 rounded-xl p-6 border border-border/50 hover:border-blue-500/30 transition-all flex flex-col"
        >
           <div className="flex items-center gap-3 mb-4">
            <div className="h-8 w-1 bg-blue-500 rounded-full" />
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" /> Highlights
            </h3>
          </div>
          <div className="space-y-4 flex-grow">
             <HighlightItemSmall 
                icon={<Users className="w-4 h-4 text-blue-500" />}
                title="Sportsmanship"
                description="Conducted in the true spirit of the game."
              />
              <HighlightItemSmall 
                icon={<Trophy className="w-4 h-4 text-yellow-500" />}
                title="Professional Standards"
                description="Technical support by TNCA Officials."
              />
              <HighlightItemSmall 
                icon={<Camera className="w-4 h-4 text-purple-500" />}
                title="Quality Infrastructure"
                description="Turf wickets and high-quality balls (SF/SG)."
              />
              <HighlightItemSmall 
                icon={<MapPin className="w-4 h-4 text-green-500" />}
                title="Cultural Exploration"
                description="Visits to Ardhanareeswarar Temple & Kodiveri Dam."
              />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

const MovingLines = () => {
  return (
    <>
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-[2px] bg-gradient-to-r from-transparent via-white/80 to-transparent w-full"
          style={{ top: `${20 + i * 15}%`, left: '-100%' }}
          animate={{
            left: ['100%', '-100%'],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + Math.random() * 4,
            ease: "linear",
            delay: Math.random() * 2,
          }}
        />
      ))}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`v-${i}`}
          className="absolute w-[2px] bg-gradient-to-b from-transparent via-yellow-400/60 to-transparent h-full"
          style={{ left: `${30 + i * 25}%`, top: '-100%' }}
          animate={{
            top: ['100%', '-100%'],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + Math.random() * 3,
            ease: "linear",
            delay: Math.random() * 2,
          }}
        />
      ))}
    </>
  );
};

const HighlightItemSmall = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="flex gap-3 items-start">
    <div className="mt-1 shrink-0 bg-background/50 p-1.5 rounded-full">{icon}</div>
    <div>
      <h4 className="font-semibold text-sm">{title}</h4>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  </div>
);

export default ZoneInfoSection;
