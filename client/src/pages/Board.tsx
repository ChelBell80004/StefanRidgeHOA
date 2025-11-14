import { BoardMemberCard } from "@/components/BoardMemberCard";
import femaleMember from "@assets/generated_images/Female_board_member_avatar_975ce1c9.png";
import maleMember from "@assets/generated_images/Male_board_member_avatar_42bb55ac.png";
import youngFemale from "@assets/generated_images/Young_female_board_member_805d72f7.png";

export default function Board() {
  // todo: remove mock functionality
  const boardMembers = [
    {
      id: "1",
      name: "Jennifer Martinez",
      title: "President",
      email: "president@stefanridge.com",
      bio: "Jennifer has been a Stefan Ridge resident for 8 years and is passionate about maintaining our community's beautiful Colorado character.",
      photoUrl: femaleMember,
    },
    {
      id: "2",
      name: "Robert Thompson",
      title: "Vice President",
      email: "vp@stefanridge.com",
      bio: "Robert brings 15 years of HOA management experience and loves organizing community events.",
      photoUrl: maleMember,
    },
    {
      id: "3",
      name: "Emily Chen",
      title: "Treasurer",
      email: "treasurer@stefanridge.com",
      bio: "Emily ensures our community's finances are well-managed and transparent for all residents.",
      photoUrl: youngFemale,
    },
    {
      id: "4",
      name: "Michael Rodriguez",
      title: "Secretary",
      email: "secretary@stefanridge.com",
      bio: "Michael keeps our community informed with detailed meeting minutes and regular communications.",
      photoUrl: maleMember,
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
          Board meetings are held on the third Thursday of each month at 7:00 PM at the 
          Community Center. All residents are welcome to attend.
        </p>
        <p className="text-muted-foreground">
          If you have questions or concerns you'd like addressed at the next meeting, please 
          contact any board member or submit them through our contact form.
        </p>
      </div>
    </div>
  );
}
