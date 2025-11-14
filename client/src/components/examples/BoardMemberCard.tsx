import { BoardMemberCard } from "../BoardMemberCard";
import femaleMember from "@assets/generated_images/Female_board_member_avatar_975ce1c9.png";

export default function BoardMemberCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <BoardMemberCard
        name="Jennifer Martinez"
        title="HOA President"
        email="president@stefanridge.com"
        bio="Jennifer has been a Stefan Ridge resident for 8 years and is passionate about maintaining our community's beautiful Colorado character."
        photoUrl={femaleMember}
      />
    </div>
  );
}
