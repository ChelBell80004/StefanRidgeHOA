import { DocumentCard } from "../DocumentCard";

export default function DocumentCardExample() {
  return (
    <div className="p-8 max-w-2xl">
      <DocumentCard
        title="HOA Covenants and Bylaws"
        category="HOA Documents"
        fileType="pdf"
        uploadDate={new Date(2024, 0, 15)}
        url="/documents/covenants.pdf"
      />
    </div>
  );
}
