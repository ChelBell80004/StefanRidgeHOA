import { FileText, Download } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface DocumentCardProps {
  title: string;
  category: string;
  fileType: string;
  uploadDate: Date;
  url: string;
}

export function DocumentCard({ title, category, fileType, uploadDate, url }: DocumentCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-document-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary" />
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-medium truncate" data-testid="text-document-title">{title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="text-xs" data-testid="badge-file-type">
                {fileType.toUpperCase()}
              </Badge>
              <span className="text-xs text-muted-foreground" data-testid="text-upload-date">
                {format(uploadDate, 'MMM d, yyyy')}
              </span>
            </div>
          </div>
          
          <Button 
            size="icon" 
            variant="ghost"
            onClick={() => console.log(`Downloading: ${url}`)}
            data-testid="button-download"
          >
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
