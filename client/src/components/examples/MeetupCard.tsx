import { MeetupCard } from "../MeetupCard";

export default function MeetupCardExample() {
  return (
    <div className="p-8 max-w-2xl">
      <MeetupCard
        id="1"
        title="Families with littles, let's go to the new playground at 2 PM Saturday"
        description="Hey neighbors! The new playground equipment just got installed and my kids are dying to try it out. Anyone else want to meet up this Saturday at 2 PM? We can let the kids play while we chat and get to know each other better!"
        authorName="Sarah Johnson"
        createdAt={new Date(Date.now() - 3600000)}
        replyCount={7}
      />
    </div>
  );
}
