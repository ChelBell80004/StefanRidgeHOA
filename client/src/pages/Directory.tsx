import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lock, Search, Mail, Phone, MapPin } from "lucide-react";

export default function Directory() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // todo: remove mock functionality
  const residents = [
    {
      id: "1",
      name: "Sarah Johnson",
      address: "1234 Maple Street",
      email: "sarah.j@email.com",
      phone: "(303) 555-0101",
    },
    {
      id: "2",
      name: "Mike Chen",
      address: "1235 Maple Street",
      email: "mike.chen@email.com",
      phone: "(303) 555-0102",
    },
    {
      id: "3",
      name: "Lisa Anderson",
      address: "1236 Maple Street",
      email: "l.anderson@email.com",
      phone: "(303) 555-0103",
    },
  ];

  const filteredResidents = residents.filter((resident) =>
    resident.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    resident.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-muted-foreground" />
            </div>
            <CardTitle className="text-2xl">Resident Directory</CardTitle>
            <p className="text-muted-foreground mt-2">
              This directory is only accessible to verified residents
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-center text-muted-foreground">
              Please log in with your Replit account to access the resident directory
            </p>
            <Button 
              className="w-full" 
              onClick={() => setIsAuthenticated(true)}
              data-testid="button-login-directory"
            >
              Log In to View Directory
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              By logging in, you agree to keep resident information private and use it 
              only for community purposes.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-3">Resident Directory</h1>
        <p className="text-xl text-muted-foreground">
          Connect with your neighbors
        </p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-residents"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredResidents.map((resident) => (
          <Card key={resident.id} data-testid={`card-resident-${resident.id}`}>
            <CardHeader>
              <CardTitle className="text-lg" data-testid="text-resident-name">
                {resident.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center text-sm">
                <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                <span data-testid="text-resident-address">{resident.address}</span>
              </div>
              {resident.email && (
                <div className="flex items-center text-sm">
                  <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                  <a 
                    href={`mailto:${resident.email}`} 
                    className="text-primary hover:underline"
                    data-testid="link-resident-email"
                  >
                    {resident.email}
                  </a>
                </div>
              )}
              {resident.phone && (
                <div className="flex items-center text-sm">
                  <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                  <span data-testid="text-resident-phone">{resident.phone}</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredResidents.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">No residents found</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
