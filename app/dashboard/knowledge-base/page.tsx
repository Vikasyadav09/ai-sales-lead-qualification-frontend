"use client";

import { useEffect, useState } from "react";
import { Search, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PlatformService } from "@/services/platform.service";
import type { KnowledgeDocument, KnowledgeSearchResult } from "@/types/platform";

export default function KnowledgeBasePage() {
  const [documents, setDocuments] = useState<KnowledgeDocument[]>([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<KnowledgeSearchResult[]>([]);

  const loadDocuments = () => {
    PlatformService.getKnowledgeDocuments().then(setDocuments);
  };

  useEffect(loadDocuments, []);

  const upload = async (file?: File) => {
    if (!file) return;
    await PlatformService.uploadKnowledgeDocument(file);
    loadDocuments();
  };

  const search = async () => {
    if (!query.trim()) return;
    setResults(await PlatformService.searchKnowledge(query));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Knowledge Base</h1>
      <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="inline-flex cursor-pointer items-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted">
            <Upload className="mr-2 h-4 w-4" />
            Upload Document
            <input className="sr-only" type="file" accept=".pdf,.txt" onChange={(event) => upload(event.target.files?.[0])} />
          </label>
          <div className="grid gap-3 md:grid-cols-2">
            {documents.map((document) => (
              <div key={document.id} className="rounded-md border p-4">
                <p className="font-medium">{document.filename}</p>
                <p className="text-sm text-muted-foreground">{document.status}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Search</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search uploaded knowledge" />
            <Button onClick={search}>
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>
          {results.map((result) => (
            <div key={`${result.document_id}-${result.chunk.slice(0, 16)}`} className="rounded-md border p-4">
              <p className="font-medium">{result.filename}</p>
              <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{result.chunk}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
