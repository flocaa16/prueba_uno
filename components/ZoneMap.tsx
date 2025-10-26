import { CustomZoneMap } from './CustomZoneMap';

interface ZoneMapProps {
  onZoneClick: (zoneId: string) => void;
  zonesData: Array<{
    id: string;
    name: string;
    statusIcon: 'complete' | 'progress' | 'critical' | 'pending';
  }>;
}

export function ZoneMap({ onZoneClick, zonesData }: ZoneMapProps) {
  return (
    <div className="relative w-full">
      <CustomZoneMap zonesData={zonesData} onZoneClick={onZoneClick} />
    </div>
  );
}
