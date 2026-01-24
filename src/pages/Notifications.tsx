import AppLayout from "@/components/layout/AppLayout";
import { useData } from "@/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Megaphone, Info } from "lucide-react";

const Notifications = () => {
  const { announcements } = useData();

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-primary/10 p-3 rounded-full">
            <Megaphone className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {announcements.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground bg-muted/30 rounded-lg">
              <Info className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p>No new notifications at the moment.</p>
            </div>
          ) : (
            announcements.map((notification) => (
              <Card key={notification.id} className={`border-l-4 shadow-sm hover:shadow-md transition-shadow ${notification.type === 'important' ? 'border-l-red-500' :
                notification.type === 'update' ? 'border-l-blue-500' :
                  'border-l-green-500'
                }`}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex gap-2 items-center">
                      <Badge variant="secondary" className={`${notification.type === 'important' ? 'bg-red-100 text-red-700' :
                        notification.type === 'update' ? 'bg-blue-100 text-blue-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                        {notification.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(notification.timestamp).toLocaleDateString()}
                        <span className="mx-1">•</span>
                        {new Date(notification.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{notification.title}</h3>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{notification.message}</p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default Notifications;
