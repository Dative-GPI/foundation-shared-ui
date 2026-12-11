import { DateType, Days } from "@dative-gpi/foundation-shared-domain/enums";
import { useAppTimeZone } from "@dative-gpi/foundation-shared-services/composables";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

const { $tr } = useTranslationsProvider();

const { getUserOffset } = useAppTimeZone();


export const applyOffset = (r: DateTimeRange, negative: boolean) => {
  const range: DateTimeRange = {
    startDay: r.startDay,
    startHour: r.startHour,
    startMinute: r.startMinute,
    endDay: r.endDay,
    endHour: r.endHour,
    endMinute: r.endMinute,
    variant: r.variant
  };

  if (r.variant === DateType.UTC) {
    let localStartHour = 0;
    let localEndHour = 0;

    if (negative) {
      localStartHour = r.startHour - getUserOffset() / 1000 / 60 / 60;
      localEndHour = r.endHour - getUserOffset() / 1000 / 60 / 60;
    }
    else {
      localStartHour = r.startHour + getUserOffset() / 1000 / 60 / 60;
      localEndHour = r.endHour + getUserOffset() / 1000 / 60 / 60;
    }

    if (![Days.AllDays].includes(r.startDay)) {
      if (localStartHour > 23) {
        range.startDay = (r.startDay + 1) % 7;
        range.startHour = localStartHour - 24;
      }
      else if (localStartHour < 0) {
        range.startDay = (r.startDay + 6) % 7;
        range.startHour = localStartHour + 24;
      }
      else {
        range.startHour = localStartHour;
      }

      if (localEndHour > 23) {
        range.endDay = (r.endDay + 1) % 7;
        range.endHour = localEndHour - 24;
      }
      else if (localEndHour < 0) {
        range.endDay = (r.endDay + 6) % 7;
        range.endHour = localEndHour + 24;
      }
      else {
        range.endHour = localEndHour;
      }
    }
    else {
      if (localStartHour > 23) {
        range.startHour = localStartHour - 24;
      }
      else if (localStartHour < 0) {
        range.startHour = localStartHour + 24;
      }
      else {
        range.startHour = localStartHour;
      }

      if (localEndHour > 23) {
        range.endHour = localEndHour - 24;
      }
      else if (localEndHour < 0) {
        range.endHour = localEndHour + 24;
      }
      else {
        range.endHour = localEndHour;
      }
    }
    return {
      startDay: range.startDay,
      startHour: range.startHour,
      startMinute: r.startMinute,
      endDay: range.endDay,
      endHour: range.endHour,
      endMinute: range.endMinute,
      variant: range.variant
    };
  }
  else {
    return r;
  }
}

export interface DateTimeRange {
  startDay: Days;
  startHour: number;
  startMinute: number;
  endDay: Days;
  endHour: number;
  endMinute: number;
  variant?: DateType;
}

export const dayLabel = (day: Days | number): string => {
  switch (day) {
    case Days.Monday:
      return $tr("ui.common.monday", "Monday");
    case Days.Tuesday:
      return $tr("ui.common.tuesday", "Tuesday");
    case Days.Wednesday:
      return $tr("ui.common.wednesday", "Wednesday");
    case Days.Thursday:
      return $tr("ui.common.thursday", "Thursday");
    case Days.Friday:
      return $tr("ui.common.friday", "Friday");
    case Days.Saturday:
      return $tr("ui.common.saturday", "Saturday");
    case Days.Sunday:
      return $tr("ui.common.sunday", "Sunday");
    default:
      return $tr("ui.common.all-days", "All days");
  }
}