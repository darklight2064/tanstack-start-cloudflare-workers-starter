/**
 * Geolocation Tab Component
 * Minimal black and white geolocation display
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Building,
  Clock,
  Globe,
  MapPin,
  Navigation,
  Server,
  Wifi,
} from "lucide-react";
import type { GeolocationTabProps } from "../types";

interface LocationItemProps {
  icon: React.ElementType;
  label: string;
  value: string;
}

function LocationItem({ icon: Icon, label, value }: LocationItemProps) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 transition-all hover:shadow-sm">
      <div className="rounded-full bg-slate-200 dark:bg-slate-800 p-2.5">
        <Icon className="h-4 w-4 text-slate-600 dark:text-slate-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
        <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
          {value || "Unknown"}
        </p>
      </div>
    </div>
  );
}

export function GeolocationTab({ geolocationData }: GeolocationTabProps) {
  return (
    <Card className="w-full overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-black dark:bg-white p-2.5 shadow-sm">
            <MapPin className="h-5 w-5 text-white dark:text-black" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold text-slate-900 dark:text-white">
              Your Location
            </CardTitle>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
              <Wifi className="h-3 w-3" />
              Detected via Cloudflare Edge Network
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {geolocationData && !("error" in geolocationData) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <LocationItem
              icon={Clock}
              label="Timezone"
              value={geolocationData.timezone || "Unknown"}
            />
            <LocationItem
              icon={Building}
              label="City"
              value={geolocationData.city || "Unknown"}
            />
            <LocationItem
              icon={Globe}
              label="Country"
              value={geolocationData.country || "Unknown"}
            />
            <LocationItem
              icon={MapPin}
              label="Region"
              value={
                geolocationData.region
                  ? `${geolocationData.region}${geolocationData.regionCode ? ` (${geolocationData.regionCode})` : ""}`
                  : "Unknown"
              }
            />
            <LocationItem
              icon={Server}
              label="Edge Location"
              value={geolocationData.colo || "Unknown"}
            />
            {(geolocationData.latitude || geolocationData.longitude) && (
              <LocationItem
                icon={Navigation}
                label="Coordinates"
                value={
                  geolocationData.latitude && geolocationData.longitude
                    ? `${geolocationData.latitude}, ${geolocationData.longitude}`
                    : "Partially available"
                }
              />
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
