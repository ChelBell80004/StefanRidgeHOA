import { useState } from "react";
import { EventCard } from "@/components/EventCard";
import { MeetupCard } from "@/components/MeetupCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Plus, Search } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Events() {
  const [searchQuery, setSearchQuery] = useState("");

  // todo: remove mock functionality
  const events = [
    {
      id: "1",
      title: "Spring Neighborhood Garage Sale",
      date: new Date(2026, 4, 16),
      time: "9:00 AM - 12:00 PM",
      location: "Stefan Ridge",
      category: "Community",
      description: "Clean out your closets and join neighbors for our community garage sale!",
    },
    {
      id: "2",
      title: "Annual Meeting",
      date: new Date(2025, 11, 6),
      time: "12:00 PM - 1:00 PM",
      location: "6859 Taft Court",
      category: "Meeting",
    },
    {
      id: "3",
      title: "Summer Wrap Party",
      date: new Date(2025, 8, 19),
      time: "6:00 PM",
      location: "Taft Court",
      category: "Social",
      description: "Join us for live music, food, and celebrating summer with your neighbors!",
    },
  ];

  const meetups = [
    {
      id: "1",
      title: "Families with littles, let's go to the new playground at 2 PM Saturday",
      description: "Hey neighbors! The new playground equipment just got installed and my kids are dying to try it out. Anyone else want to meet up this Saturday at 2 PM? We can let the kids play while we chat and get to know each other better!",
      authorName: "Chelsie Bell",
      createdAt: new Date(Date.now() - 3600000),
      replyCount: 7,
    },
    {
      id: "2",
      title: "Morning walking group - join us!",
      description: "Looking to start a morning walking group around the neighborhood. Thinking 6:30 AM on weekdays. Anyone interested?",
      authorName: "Joe and Julie",
      createdAt: new Date(Date.now() - 7200000),
      replyCount: 12,
    },
    {
      id: "3",
      title: "Book club meeting next Thursday",
      description: "Our neighborhood book club is meeting next Thursday at 7 PM. This month we're reading 'Where the Crawdads Sing'. New members always welcome!",
      authorName: "Nina Panek",
      createdAt: new Date(Date.now() - 86400000),
      replyCount: 5,
    },
  ];

  const handleCreateMeetup = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating new meetup");
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-3">Events & Meetups</h1>
          <p className="text-xl text-muted-foreground">
            Stay connected with your neighbors
          </p>
        </div>
      </div>

      <Tabs defaultValue="events" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="events" data-testid="tab-events">
            <Calendar className="w-4 h-4 mr-2" />
            Events
          </TabsTrigger>
          <TabsTrigger value="meetups" data-testid="tab-meetups">
            Meetups
          </TabsTrigger>
        </TabsList>

        <TabsContent value="events" className="space-y-6 mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-events"
                />
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="meetups" className="space-y-6 mt-6" id="meetups">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">
                Organize casual gatherings with your neighbors
              </p>
              <Dialog>
              <DialogTrigger asChild>
                <Button data-testid="button-create-meetup">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Meetup
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create a New Meetup</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleCreateMeetup} className="space-y-4">
                  <div>
                    <Label htmlFor="meetup-title">Title</Label>
                    <Input
                      id="meetup-title"
                      placeholder="e.g., Coffee meetup at the park"
                      data-testid="input-meetup-title"
                    />
                  </div>
                  <div>
                    <Label htmlFor="meetup-description">Description</Label>
                    <Textarea
                      id="meetup-description"
                      placeholder="Tell neighbors about your meetup idea..."
                      rows={4}
                      data-testid="input-meetup-description"
                    />
                  </div>
                  <div>
                    <Label htmlFor="author-name">Your Name</Label>
                    <Input
                      id="author-name"
                      placeholder="Your name"
                      data-testid="input-author-name"
                    />
                  </div>
                  <Button type="submit" className="w-full" data-testid="button-submit-meetup">
                    Post Meetup
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
            </div>
            <p className="text-sm text-muted-foreground">
              To get notified of updates on a particular meetup, click the mail icon to set alerts on this conversation to your email.
            </p>
          </div>

          <Separator />

          <div className="space-y-4">
            {meetups.map((meetup) => (
              <MeetupCard key={meetup.id} {...meetup} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
