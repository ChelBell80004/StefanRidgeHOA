import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Users, TreePine, Calendar } from "lucide-react";

export default function About() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-3">About Stefan Ridge</h1>
        <p className="text-xl text-muted-foreground">
          A Great Place to Live in Arvada, Colorado
        </p>
      </div>

      <Card>
        <CardContent className="p-8">
          <p className="text-lg leading-relaxed">
            Stefan Ridge is a vibrant homeowners association located in beautiful Arvada, Colorado. 
            Nestled against the stunning backdrop of the Rocky Mountains, our community is home to 
            families who value neighborhood connection, outdoor living, and the Colorado lifestyle.
          </p>
          <p className="text-lg leading-relaxed mt-4">
            Since our establishment, we've maintained a strong commitment to preserving our 
            neighborhood's character while fostering a welcoming environment for all residents. 
            Our HOA works together to maintain common areas, organize community events, and ensure 
            that Stefan Ridge remains a wonderful place to call home.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <Home className="w-8 h-8 text-primary mb-2" />
            <CardTitle>150+ Homes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              A thriving community of homeowners and families
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <TreePine className="w-8 h-8 text-secondary mb-2" />
            <CardTitle>Park & Trails</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Beautiful green spaces and walking trails
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Users className="w-8 h-8 text-primary mb-2" />
            <CardTitle>Active Community</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Regular events and neighbor meetups year-round
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Calendar className="w-8 h-8 text-secondary mb-2" />
            <CardTitle>Since 2005</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Two decades of community excellence
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Community Guidelines</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Our Values</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Respect for neighbors and property</li>
              <li>Maintenance of home exteriors and yards</li>
              <li>Responsible pet ownership</li>
              <li>Participation in community activities</li>
              <li>Environmental stewardship</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Architectural Standards</h3>
            <p className="text-muted-foreground">
              All exterior modifications require approval from the HOA board to maintain our 
              neighborhood's cohesive aesthetic and property values. Please submit requests 
              through our contact form or attend a board meeting.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
