import { BoardMemberCard } from "@/components/BoardMemberCard";
import angelaBjerke from "@assets/image_1763156917156.png";
import bradBell from "@assets/image_1763156805812.png";

export default function Board() {
  const boardMembers = [
    {
      id: "1",
      name: "Angela Bjerke",
      title: "President",
      email: "president@stefanridge.com",
      phone: "303-946-5240",
      bio: "Angela is dedicated to fostering a welcoming and well-maintained community for all Stefan Ridge residents.",
      photoUrl: angelaBjerke,
    },
    {
      id: "2",
      name: "Open Position",
      title: "Vice President",
      isOpen: true,
    },
    {
      id: "3",
      name: "Brad Bell",
      title: "Corporate Secretary",
      email: "secretary@stefanridge.com",
      phone: "412-260-4719",
      bio: "Brad keeps our community informed with detailed meeting minutes and regular communications.",
      photoUrl: bradBell,
    },
    {
      id: "4",
      name: "Open Position",
      title: "Treasurer",
      isOpen: true,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-3">Board Members</h1>
        <p className="text-xl text-muted-foreground">
          Meet the dedicated volunteers who serve our community
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {boardMembers.map((member) => (
          <BoardMemberCard key={member.id} {...member} />
        ))}
      </div>

      <div className="mt-12 p-6 bg-muted rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">Board Meetings</h2>
        <p className="text-muted-foreground mb-4">
          Board meetings are held quarterly throughout the year. Additionally, there is an 
          annual meeting each Fall season which all residents are invited to attend.
        </p>
        <p className="text-muted-foreground">
          If you have questions or concerns you'd like addressed at the next meeting, please 
          contact any board member or submit them through our contact form.
        </p>
      </div>
    </div>
  );
}
