import { HeroSection } from "@/components/HeroSection";
import { EventCard } from "@/components/EventCard";
import { MeetupCard } from "@/components/MeetupCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Home() {
  // todo: remove mock functionality
  const upcomingEvents = [
    {
      id: "1",
      title: "Spring Community Cleanup",
      date: new Date(2025, 3, 15),
      time: "9:00 AM - 12:00 PM",
      location: "Stefan Ridge Park",
      category: "Community",
      description: "Join your neighbors for our annual spring cleanup event.",
    },
    {
      id: "2",
      title: "HOA Board Meeting",
      date: new Date(2025, 3, 20),
      time: "7:00 PM - 8:30 PM",
      location: "Community Center",
      category: "Meeting",
    },
    {
      id: "3",
      title: "Summer Block Party",
      date: new Date(2025, 5, 10),
      time: "3:00 PM - 7:00 PM",
      location: "Maple Street Cul-de-sac",
      category: "Social",
      description: "Food, games, and fun for the whole family!",
    },
  ];

  const recentMeetups = [
    {
      id: "1",
      title: "Families with littles, let's go to the new playground at 2 PM Saturday",
      description: "Hey neighbors! The new playground equipment just got installed and my kids are dying to try it out. Anyone else want to meet up this Saturday at 2 PM?",
      authorName: "Sarah Johnson",
      createdAt: new Date(Date.now() - 3600000),
      replyCount: 7,
    },
    {
      id: "2",
      title: "Morning walking group - join us!",
      description: "Looking to start a morning walking group around the neighborhood. Thinking 6:30 AM on weekdays. Anyone interested?",
      authorName: "Mike Chen",
      createdAt: new Date(Date.now() - 7200000),
      replyCount: 12,
    },
  ];

  return (
    <div className="space-y-12">
      <HeroSection />

      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold">Upcoming Events</h2>
            <p className="text-muted-foreground mt-1">What's happening in our community</p>
          </div>
          <Link href="/events">
            <Button variant="ghost" data-testid="button-view-all-events">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {upcomingEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold">Recent Meetups</h2>
            <p className="text-muted-foreground mt-1">Neighbor-organized gatherings</p>
          </div>
          <Link href="/events#meetups">
            <Button variant="ghost" data-testid="button-view-all-meetups">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {recentMeetups.map((meetup) => (
            <MeetupCard key={meetup.id} {...meetup} />
          ))}
        </div>
      </section>
    </div>
  );
}
