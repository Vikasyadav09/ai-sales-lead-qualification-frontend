"use client";

import { useEffect, useMemo, useState } from "react";
import { Plug, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlatformService } from "@/services/platform.service";
import type { IntegrationConnection, LeadCaptureSource } from "@/types/platform";

const crmProviders = ["hubspot", "salesforce"];
const captureProviders = ["facebook", "linkedin", "google", "website_widget"];

export default function IntegrationsPage() {
  const [connections, setConnections] = useState<IntegrationConnection[]>([]);
  const [sources, setSources] = useState<LeadCaptureSource[]>([]);
  const [loading, setLoading] = useState(false);

  const connectedByProvider = useMemo(
    () => new Map(connections.map((connection) => [connection.provider, connection])),
    [connections]
  );

  const load = (showLoading = true) => {
    if (showLoading) setLoading(true);
    return Promise.all([PlatformService.getIntegrations(), PlatformService.getLeadCaptureSources()])
      .then(([connectionData, sourceData]) => {
        setConnections(connectionData);
        setSources(sourceData);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    Promise.all([PlatformService.getIntegrations(), PlatformService.getLeadCaptureSources()])
      .then(([connectionData, sourceData]) => {
        setConnections(connectionData);
        setSources(sourceData);
      })
      .finally(() => setLoading(false));
  }, []);

  const connect = async (provider: string) => {
    await PlatformService.connectIntegration(provider);
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Integrations</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {crmProviders.map((provider) => {
          const connection = connectedByProvider.get(provider);
          return (
            <Card key={provider}>
              <CardHeader>
                <CardTitle className="capitalize">{provider}</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between gap-4">
                <Badge variant={connection?.is_active ? "default" : "outline"}>
                  {connection?.status || "disconnected"}
                </Badge>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => PlatformService.syncIntegration(provider)}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Sync
                  </Button>
                  <Button size="sm" onClick={() => connect(provider)}>
                    <Plug className="mr-2 h-4 w-4" />
                    Connect
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lead Capture Sources</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {captureProviders.map((provider) => (
              <Button
                key={provider}
                variant="outline"
                size="sm"
                onClick={() => PlatformService.createLeadCaptureSource(provider, `${provider} source`).then(() => load())}
              >
                Add {provider.replace("_", " ")}
              </Button>
            ))}
          </div>
          {loading ? <p className="text-sm text-muted-foreground">Loading integrations...</p> : null}
          <div className="grid gap-3 md:grid-cols-2">
            {sources.map((source) => (
              <div key={source.id} className="rounded-md border p-4">
                <p className="font-medium">{source.name}</p>
                <p className="text-sm text-muted-foreground">{source.provider} · {source.status}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
