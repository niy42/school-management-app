"use client";

import React, { useEffect, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import type { CalendarApi } from "@fullcalendar/core";
import timeGridPlugin from "@fullcalendar/timegrid";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import LeftIcon from "@/modules/shared/assets/svgs/chevronLeft.svg";
import RightIcon from "@/modules/shared/assets/svgs/chevronRight.svg";
import "./calendar.css";
import "tippy.js/dist/tippy.css";
import { sampleEvents } from "./dummyData";
import ClockIcon from "@/modules/shared/assets/svgs/clock.svg";
import EventDetailsModal from "./EventDetailModal";
import { EventDetails } from "./EventTypes";
import { EventLike } from "./EventTypes";
import { EventClickArg } from "@fullcalendar/core";
import { ModalPosition } from "./EventTypes";
import CustomViewSelect from "./components/ViewDropdown";

export default function CalendarView() {
  const [calendarApi, setCalendarApi] = useState<CalendarApi | null>(null);
  const [rangeLabel, setRangeLabel] = useState("");
  const [view, setView] = useState("timeGridWeek");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventDetails | null>(null);
  const [modalPosition, setModalPosition] = useState<ModalPosition | null>(null);
  const calendarRef = useRef(null);

  const handleEventClick = (clickInfo: EventClickArg) => {
    // 1. Extract the event details
    const event = clickInfo.event;

    // 💡 1. CAPTURE POSITION
    // Get the DOM Rect of the clicked event element (el)
    const rect = clickInfo.el.getBoundingClientRect();

    // Calculate the position:
    // - x (left): where the element starts
    // - y (top): where the element ends (to display the modal *under* it)
    const position: ModalPosition = {
      x: rect.left,
      y: rect.bottom + window.scrollY, // Add scrollY for correct absolute positioning
    };
    // 2. Format the data for your modal (optional, but good practice)
    const eventDetails = {
      id: event.id,
      title: event.title,
      start: event.start,
      extendedProps: event.extendedProps as EventDetails["extendedProps"], // For custom fields like 'Sarah Mitchell'
      // You might need to check if event.end exists
    };

    // 3. Set the state to display the details in the modal
    setSelectedEvent(eventDetails);
    setModalPosition(position);
    setModalOpen(true);

    // Optional: Stop the default FullCalendar behavior (like navigation)
    clickInfo.jsEvent.preventDefault();
  };

  useEffect(() => {
    const calendarEl = document.querySelector<HTMLElement>(".fc-timegrid-body");
    if (!calendarEl) return;

    // Avoid duplicates
    let line = calendarEl.querySelector<HTMLDivElement>(".custom-now-line");
    if (!line) {
      line = document.createElement("div");
      line.classList.add("custom-now-line");
      calendarEl.appendChild(line);
    }

    const updateLinePosition = () => {
      if (!line) return;
      const now = new Date();
      const hours = now.getHours() + now.getMinutes() / 60;
      const totalHeight = calendarEl.scrollHeight;
      const top = (hours / 24) * totalHeight;
      line.style.top = `${top}px`;
    };

    updateLinePosition();
    const intervalId = setInterval(updateLinePosition, 60000); // update every minute

    return () => {
      clearInterval(intervalId);
      line?.remove(); // clean up the line on unmount
    };
  }, []);

  // when the view selection changes (Monthly/Weekly/Daily), tell FullCalendar to switch views
  useEffect(() => {
    if (!calendarApi) return;
    try {
      calendarApi.changeView(view);
    } catch {
      // ignore if changeView isn't available yet
    }
  }, [view, calendarApi]);

  function updateRangeLabel(api: CalendarApi) {
    const view = api.view;
    const start = view.currentStart;
    const end = new Date(view.currentEnd.getTime() - 1);
    const startDay = start.getDate();
    const endDay = end.getDate();
    const month = start.toLocaleString(undefined, { month: "long" });
    const year = start.getFullYear();
    setRangeLabel(`${startDay} - ${endDay} ${month}, ${year}`);
  }

  function goPrev() {
    const api = calendarApi;
    api?.prev();
    if (api) updateRangeLabel(api);
  }

  function goNext() {
    const api = calendarApi;
    api?.next();
    if (api) updateRangeLabel(api);
  }

  function formatTimeRange(start?: Date | null, end?: Date | null) {
    if (!start) return "";
    const s = start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const e = end ? end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
    return e ? `${s} - ${e}` : s;
  }

  // Split events that span multiple days into day-segmented events so they render
  // inside each day's column rather than drawing a long trailing highlight.
  function splitAcrossMidnight(ev: EventLike) {
    const start = new Date(ev.start);
    const end = new Date(ev.end);
    // if same day, return original
    const segments = [];
    let cur = new Date(start);

    // Helper: set time to 23:59:59.999 for end-of-day
    const endOfDay = (d: Date) => {
      const o = new Date(d);
      o.setHours(23, 59, 59, 999);
      return o;
    };

    // iterate day by day until we pass end
    let idx = 0;
    while (cur <= end) {
      const dayStart = idx === 0 ? new Date(start) : new Date(cur.setHours(0, 0, 0, 0));
      // calculate this segment's end: either event end (if same day) or end of this day
      const thisSegEnd = new Date(Math.min(end.getTime(), endOfDay(dayStart).getTime()));

      segments.push({
        ...ev,
        id: `${ev.id || "evt"}-${idx}`,
        start: dayStart.toISOString(),
        end: thisSegEnd.toISOString(),
      });

      // move cur to next day at 00:00
      cur = new Date(dayStart);
      cur.setDate(cur.getDate() + 1);
      cur.setHours(0, 0, 0, 0);
      idx += 1;
      // stop if we've reached or passed original end
      if (cur > end) break;
    }

    return segments;
  }

  const displayedEvents = sampleEvents.flatMap((ev: EventLike) => {
    try {
      const s = new Date(ev.start);
      const e = new Date(ev.end);
      // if spans to a different calendar day, split
      if (s.toDateString() !== e.toDateString()) {
        return splitAcrossMidnight(ev).map((seg) => ({
          ...seg,
          id: seg.id ? String(seg.id) : undefined,
        }));
      }
    } catch {
      // fallback to returning original if parsing fails
    }
    // Ensure id is a string for FullCalendar
    return {
      ...ev,
      id: ev.id ? String(ev.id) : undefined,
    };
  });

  return (
    <div className="mr-5">
      <div className="mb-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center  gap-2 bg-slate-50 border border-text-tertiary/20 rounded-md text-sm">
            <button
              onClick={goPrev}
              aria-label="prev"
              className="pr-2 py-1 border border-text-tertiary/20 rounded"
            >
              <LeftIcon />
            </button>
            <div className="px-2 text-xs font-medium">{rangeLabel || "13 - 19 January, 2025"}</div>
            <button
              onClick={goNext}
              aria-label="next"
              className="px-1 py-1 border border-text-tertiary/20 rounded"
            >
              <RightIcon />
            </button>
          </div>
          <CustomViewSelect view={view} setView={setView} />
        </div>
      </div>

      <div className="bg-white relative rounded-lg shadow-sm ">
        <div className="absolute top-4 left-6 z-1000">
          <ClockIcon />
        </div>
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView={view}
          ref={calendarRef}
          nowIndicator={false}
          headerToolbar={false}
          allDaySlot={false}
          eventClick={handleEventClick}
          slotDuration="01:00:00" // 🟢 one-hour slots
          slotLabelInterval="01:00:00" // 🟢 show label every hour
          slotMinTime="00:00:00"
          slotMaxTime="24:00:00"
          slotEventOverlap={false}
          dayHeaderContent={(arg: { date: Date }) => (
            <div className="flex items-center justify-center py-5">
              <div className="text-xs font-semibold text-slate-600">
                {arg.date.toLocaleString("en-US", { weekday: "long" })}
              </div>
              <div className="text-xs text-slate-500 px-2">{arg.date.getDate()}</div>
            </div>
          )}
          events={displayedEvents}
          editable={true}
          selectable={true}
          businessHours={false}
          eventDrop={() => {}}
          viewDidMount={(arg) => {
            const api = arg.view.calendar as CalendarApi;
            setCalendarApi(api);
            updateRangeLabel(api);
          }}
          datesSet={(arg) => {
            const api = arg.view.calendar as CalendarApi;
            setCalendarApi(api);
            updateRangeLabel(api);
          }}
          eventContent={(arg) => {
            const start = arg.event.start;
            const end = arg.event.end;
            const timeText = formatTimeRange(start, end);
            const colorKey = arg.event.extendedProps?.color || "teal";

            const colorMap: Record<string, string> = {
              teal: "teal bg-teal-50 border-[#005F73] text-teal-900",
              orange: "orange bg-orange-50 border-[#FE4711] text-orange-800",
              purple: "purple bg-violet-50 border-violet-600 text-violet-800",
              blue: "blue bg-sky-50 border-sky-600 text-sky-800",
            };

            const classes = colorMap[colorKey] || colorMap.teal;

            return (
              <div
                className={`px-2 flex flex-col justify-center w-full h-full border rounded-md ${classes}`}
              >
                <div className="flex items-center justify-start gap-2">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md text-white text-xs">
                    {timeText}
                  </span>
                </div>
                <div className="mt-1 text-xs font-medium truncate">{arg.event.title}</div>
              </div>
            );
          }}
          height="auto"
        />
        {/* Custom Modal/Popover Component */}
        {modalOpen && selectedEvent && (
          <EventDetailsModal
            event={selectedEvent}
            onClose={() => {
              setModalOpen(false);
              setModalPosition(null);
            }}
            position={modalPosition}
          />
        )}
      </div>
    </div>
  );
}
