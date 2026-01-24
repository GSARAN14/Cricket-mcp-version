import { Megaphone, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useData } from "@/context/DataContext";

const AnnouncementCard = () => {
  const { announcements } = useData();
  const [isVisible, setIsVisible] = useState(true);
  const [latestAnnouncement, setLatestAnnouncement] = useState<any>(null);

  useEffect(() => {
    if (announcements.length > 0) {
      setLatestAnnouncement(announcements[0]); // Get the most recent one
      setIsVisible(true);
    }
  }, [announcements]);

  if (!isVisible || !latestAnnouncement) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="container mx-auto px-4 mt-8 mb-4 relative z-20"
      >
        <Card className={`bg-gradient-to-r border-l-4 shadow-md ${latestAnnouncement.type === 'important' ? 'from-red-50 to-orange-50 border-l-red-600' :
            latestAnnouncement.type === 'update' ? 'from-blue-50 to-indigo-50 border-l-blue-600' :
              'from-green-50 to-emerald-50 border-l-green-600'
          }`}>
          <CardContent className="p-4 flex items-start gap-4">
            <div className={`p-2 rounded-full mt-1 flex-shrink-0 ${latestAnnouncement.type === 'important' ? 'bg-red-100 text-red-600' :
                latestAnnouncement.type === 'update' ? 'bg-blue-100 text-blue-600' :
                  'bg-green-100 text-green-600'
              }`}>
              <Megaphone className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 className={`font-semibold text-lg ${latestAnnouncement.type === 'important' ? 'text-red-900' :
                  latestAnnouncement.type === 'update' ? 'text-blue-900' :
                    'text-green-900'
                }`}>
                {latestAnnouncement.title}
              </h3>
              <p className={`mt-1 ${latestAnnouncement.type === 'important' ? 'text-red-700' :
                  latestAnnouncement.type === 'update' ? 'text-blue-700' :
                    'text-green-700'
                }`}>
                {latestAnnouncement.message}
              </p>
              <p className="text-xs text-muted-foreground/60 mt-1">
                {new Date(latestAnnouncement.timestamp).toLocaleString()}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground -mt-1 -mr-2"
              onClick={() => setIsVisible(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};

export default AnnouncementCard;
