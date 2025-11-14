import { useState } from "react";
import { DocumentCard } from "@/components/DocumentCard";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Documents() {
  const [searchQuery, setSearchQuery] = useState("");

  // todo: remove mock functionality
  const documents = [
    {
      id: "1",
      title: "HOA Covenants and Bylaws",
      category: "HOA Documents",
      fileType: "pdf",
      uploadDate: new Date(2024, 0, 15),
      url: "/documents/covenants.pdf",
    },
    {
      id: "2",
      title: "Architectural Guidelines",
      category: "HOA Documents",
      fileType: "pdf",
      uploadDate: new Date(2024, 1, 1),
      url: "/documents/arch-guidelines.pdf",
    },
    {
      id: "3",
      title: "Annual Budget 2025",
      category: "Financial",
      fileType: "pdf",
      uploadDate: new Date(2024, 11, 15),
      url: "/documents/budget-2025.pdf",
    },
    {
      id: "4",
      title: "March 2025 Board Meeting Minutes",
      category: "Meeting Minutes",
      fileType: "pdf",
      uploadDate: new Date(2025, 2, 20),
      url: "/documents/minutes-mar-2025.pdf",
    },
    {
      id: "5",
      title: "Modification Request Form",
      category: "Forms",
      fileType: "pdf",
      uploadDate: new Date(2024, 0, 10),
      url: "/documents/mod-request.pdf",
    },
    {
      id: "6",
      title: "Snow Removal Policy",
      category: "Policies",
      fileType: "pdf",
      uploadDate: new Date(2023, 9, 1),
      url: "/documents/snow-policy.pdf",
    },
  ];

  const categories = ["All", "HOA Documents", "Meeting Minutes", "Forms", "Policies", "Financial"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || doc.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-3">Documents</h1>
        <p className="text-xl text-muted-foreground">
          Access important HOA documents and forms
        </p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-documents"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList className="flex-wrap h-auto">
          {categories.map((category) => (
            <TabsTrigger 
              key={category} 
              value={category}
              data-testid={`tab-${category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={activeCategory} className="mt-6 space-y-3">
          {filteredDocuments.map((doc) => (
            <DocumentCard key={doc.id} {...doc} />
          ))}
          {filteredDocuments.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">No documents found</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
