export interface EventDetails {
  id: string | number;
  title: string;
  start: Date | null; 
  extendedProps: {
    organizer: string;
    status: string;
    [key: string]: unknown; // Allows other unknown properties
  };
}

export interface ModalPosition {
  x: number; // Left coordinate
  y: number; // Top coordinate
}
export type EventLike = {
  id?: string | number;
  title?: string;
  start: string;
  end: string;
  extendedProps?: Record<string, unknown>;
  [k: string]: unknown;
};

export interface EventDetailsModalProps {
  // This event can be the CalendarEventDetails type OR null
  event: EventDetails | null; 
  position: ModalPosition | null;
  // A function that takes no arguments and returns nothing (void)
  onClose: () => void; 
}