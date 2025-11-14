import { useState } from "react";
import { MessageSquare, Mail, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";

interface MeetupCardProps {
  id: string;
  title: string;
  description: string;
  authorName: string;
  createdAt: Date;
  replyCount: number;
}

export function MeetupCard({ id, title, description, authorName, createdAt, replyCount }: MeetupCardProps) {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
    console.log(`Subscription toggled for meetup ${id}: ${!isSubscribed}`);
  };

  return (
    <Card className="hover-elevate" data-testid={`card-meetup-${id}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <Avatar>
              <AvatarFallback>{authorName.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <CardTitle className="text-lg">{title}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                by {authorName} • {formatDistanceToNow(createdAt, { addSuffix: true })}
              </p>
            </div>
          </div>
          <Button
            variant={isSubscribed ? "default" : "ghost"}
            size="icon"
            onClick={handleSubscribe}
            data-testid={`button-subscribe-${id}`}
          >
            {isSubscribed ? <Bell className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm mb-4" data-testid="text-meetup-description">{description}</p>
        <div className="flex items-center text-sm text-muted-foreground">
          <MessageSquare className="w-4 h-4 mr-1" />
          <span data-testid="text-reply-count">{replyCount} {replyCount === 1 ? 'reply' : 'replies'}</span>
        </div>
      </CardContent>
    </Card>
  );
}
