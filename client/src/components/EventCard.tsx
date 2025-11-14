import { Calendar, MapPin, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface EventCardProps {
  title: string;
  date: Date;
  time: string;
  location?: string;
  category?: string;
  description?: string;
}

export function EventCard({ title, date, time, location, category, description }: EventCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-event-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-lg">{title}</CardTitle>
            {description && (
              <p className="text-sm text-muted-foreground mt-2">{description}</p>
            )}
          </div>
          {category && (
            <Badge variant="secondary" data-testid={`badge-category-${category}`}>
              {category}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center text-sm">
            <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
            <span data-testid="text-event-date">{format(date, 'MMMM d, yyyy')}</span>
          </div>
          <div className="flex items-center text-sm">
            <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
            <span data-testid="text-event-time">{time}</span>
          </div>
          {location && (
            <div className="flex items-center text-sm">
              <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
              <span data-testid="text-event-location">{location}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
