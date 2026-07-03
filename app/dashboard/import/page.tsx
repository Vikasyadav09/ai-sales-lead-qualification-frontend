"use client";

import { useState } from "react";
import { Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PlatformService } from "@/services/platform.service";
import type { CsvImportResult } from "@/types/platform";

export default function CsvImportPage() {
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<CsvImportResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file?: File) => {
    if (!file) return;
    setIsUploading(true);
    setError(null);
    setResult(null);
    try {
      const response = await PlatformService.importLeads(file);
      setResult(response);
    } catch {
      setError("CSV import failed. Check required columns and try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">CSV Import</h1>
          <p className="text-sm text-muted-foreground">Upload leads with first_name and optional contact fields.</p>
        </div>
        <Button asChild variant="outline">
          <a href={PlatformService.exportLeadsUrl()}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </a>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Import Leads</CardTitle>
          <CardDescription>Columns: first_name, last_name, email, phone, company, job_title, source, notes.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed bg-muted/30 p-8 text-center transition-colors hover:bg-muted/60">
            <Upload className="mb-3 h-8 w-8 text-muted-foreground" />
            <span className="text-sm font-medium">Drop CSV here or choose a file</span>
            <input
              className="sr-only"
              type="file"
              accept=".csv,text/csv"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />
          </label>
          {isUploading ? <Progress value={65} /> : null}
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          {result ? (
            <div className="rounded-md border p-4 text-sm">
              <p className="font-medium">{result.imported} leads imported</p>
              {result.errors.length ? (
                <div className="mt-3 space-y-1 text-muted-foreground">
                  {result.errors.map((item) => (
                    <p key={`${item.row}-${item.error}`}>Row {item.row}: {item.error}</p>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
