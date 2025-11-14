import { Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface BoardMemberCardProps {
  name: string;
  title: string;
  email: string;
  bio?: string;
  photoUrl?: string;
}

export function BoardMemberCard({ name, title, email, bio, photoUrl }: BoardMemberCardProps) {
  return (
    <Card data-testid={`card-board-member-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader>
        <div className="flex flex-col items-center text-center gap-3">
          <Avatar className="w-24 h-24">
            {photoUrl && <AvatarImage src={photoUrl} alt={name} />}
            <AvatarFallback className="text-2xl">
              {name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle data-testid="text-member-name">{name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1" data-testid="text-member-title">{title}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {bio && (
          <p className="text-sm text-center" data-testid="text-member-bio">{bio}</p>
        )}
        <Button 
          variant="outline" 
          className="w-full" 
          onClick={() => window.location.href = `mailto:${email}`}
          data-testid="button-email-member"
        >
          <Mail className="w-4 h-4 mr-2" />
          Contact
        </Button>
      </CardContent>
    </Card>
  );
}
