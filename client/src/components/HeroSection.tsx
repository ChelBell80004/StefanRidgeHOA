import { Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import mountainBg from "@assets/generated_images/Colorado_mountain_header_background_7855850a.png";

export function HeroSection() {
  return (
    <div className="relative w-full h-[400px] rounded-lg overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${mountainBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
      </div>
      
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Welcome to Stefan Ridge
        </h1>
        <p className="text-xl text-white/90 mb-8 max-w-2xl">
          A Great Place to Live in Arvada, Colorado
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/events">
            <Button 
              size="lg" 
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20"
              data-testid="button-view-events"
            >
              <Calendar className="w-5 h-5 mr-2" />
              View Events
            </Button>
          </Link>
          <Link href="/events#meetups">
            <Button 
              size="lg" 
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20"
              data-testid="button-join-meetups"
            >
              <Users className="w-5 h-5 mr-2" />
              Join Meetups
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
