"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { InteractiveMapPanel } from "./interactive-map-panel";
import type { HotelCard } from "@/lib/types";

interface MobileMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotels: HotelCard[];
  selectedHotelId?: string;
  onHotelSelect?: (hotelId: string) => void;
}

export function MobileMapModal({
  isOpen,
  onClose,
  hotels,
  selectedHotelId,
  onHotelSelect,
}: MobileMapModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-full h-full p-0 gap-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Map View</DialogTitle>
        </DialogHeader>
        <div className="h-full">
          <InteractiveMapPanel
            hotels={hotels}
            selectedHotelId={selectedHotelId}
            onHotelSelect={onHotelSelect}
            isExpanded={false}
            onClose={onClose}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

