import { useState } from "react";
import { DocumentCard } from "@/components/DocumentCard";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Documents() {
  const [searchQuery, setSearchQuery] = useState("");

  const documents = [
    {
      id: "1",
      title: "Architectural Guidelines",
      category: "HOA Documents",
      fileType: "pdf",
      uploadDate: new Date(2024, 0, 15),
      url: "/documents/architectural-guidelines.pdf",
    },
    {
      id: "2",
      title: "Architectural Approval Form",
      category: "HOA Documents",
      fileType: "pdf",
      uploadDate: new Date(2024, 0, 15),
      url: "/documents/architectural-approval-form.pdf",
    },
    {
      id: "3",
      title: "Solar Guidelines",
      category: "HOA Documents",
      fileType: "pdf",
      uploadDate: new Date(2024, 0, 15),
      url: "/documents/solar-guidelines.pdf",
    },
    {
      id: "4",
      title: "Covenants",
      category: "HOA Documents",
      fileType: "pdf",
      uploadDate: new Date(2024, 0, 15),
      url: "/documents/covenants.pdf",
    },
    {
      id: "5",
      title: "Rules",
      category: "HOA Documents",
      fileType: "pdf",
      uploadDate: new Date(2024, 0, 15),
      url: "/documents/rules.pdf",
    },
    {
      id: "6",
      title: "Bylaws of the Stefan Ridge HOA",
      category: "HOA Documents",
      fileType: "pdf",
      uploadDate: new Date(2024, 0, 15),
      url: "/documents/bylaws.pdf",
    },
    {
      id: "7",
      title: "Articles of Incorporation",
      category: "HOA Documents",
      fileType: "pdf",
      uploadDate: new Date(2024, 0, 15),
      url: "/documents/articles-of-incorporation.pdf",
    },
    {
      id: "8",
      title: "Insurance Declarations",
      category: "HOA Documents",
      fileType: "pdf",
      uploadDate: new Date(2024, 0, 15),
      url: "/documents/insurance-declarations.pdf",
    },
    {
      id: "9",
      title: "November 2025 Board Meeting Minutes",
      category: "Meeting Minutes",
      fileType: "pdf",
      uploadDate: new Date(2025, 10, 15),
      url: "/documents/minutes-nov-2025.pdf",
    },
    {
      id: "10",
      title: "2025 Annual Budget",
      category: "Financials",
      fileType: "pdf",
      uploadDate: new Date(2024, 11, 1),
      url: "/documents/budget-2025.pdf",
    },
  ];

  const categories = ["All", "HOA Documents", "Meeting Minutes", "Financials"];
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
