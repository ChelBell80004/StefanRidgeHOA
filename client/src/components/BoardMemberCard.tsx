import { Mail, Phone, UserPlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface BoardMemberCardProps {
  name: string;
  title: string;
  email?: string;
  phone?: string;
  bio?: string;
  photoUrl?: string;
  isOpen?: boolean;
}

export function BoardMemberCard({ name, title, email, phone, bio, photoUrl, isOpen }: BoardMemberCardProps) {
  if (isOpen) {
    return (
      <Card data-testid={`card-board-member-open-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        <CardHeader>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
              <UserPlus className="w-12 h-12 text-muted-foreground" />
            </div>
            <div>
              <CardTitle data-testid="text-member-name">{title}</CardTitle>
              <Badge variant="secondary" className="mt-2">Open Position</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-center text-muted-foreground" data-testid="text-open-position">
            Interested in serving on the HOA board? Contact us to learn more about this volunteer opportunity.
          </p>
        </CardContent>
      </Card>
    );
  }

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
        <div className="space-y-2">
          {email && (
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => window.location.href = `mailto:${email}`}
              data-testid="button-email-member"
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
          )}
          {phone && (
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => window.location.href = `tel:${phone}`}
              data-testid="button-phone-member"
            >
              <Phone className="w-4 h-4 mr-2" />
              {phone}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
