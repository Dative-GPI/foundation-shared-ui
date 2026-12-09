import { addMilliseconds, format, parse, subDays } from "date-fns";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";
import { ISO_FORMAT, OPTIONS } from "@dative-gpi/foundation-shared-domain/tools";

import { useAppLanguageCode, useAppTimeZone } from "./app/";

export const useDateFormat = () => {
  const { $tr } = useTranslationsProvider();

  const { languageCode } = useAppLanguageCode();
  const { timeZone, getOffsetDifference, getMachineOffset } = useAppTimeZone();

  // Sans langue ni fuseau choisis, Intl prend ceux de la machine : `[]` pour la langue, pas de `timeZone` dans les options.
  const toLocaleString = (date: Date, options: Intl.DateTimeFormatOptions): string => {
    return date.toLocaleString(languageCode.value ?? [], timeZone.value != null ? { ...options, timeZone: timeZone.value } : options);
  };

  const isEpochToday = (value: number | null): boolean => {
    if (value == null || !isFinite(value)) {
      return false;
    }
    const date = new Date(value);
    const now = new Date();
    return toLocaleString(date, OPTIONS.shortDate) 
      === toLocaleString(now, OPTIONS.shortDate);
  }

  const isEpochYesterday = (value: number | null): boolean => {
    if (value == null || !isFinite(value)) {
      return false;
    }
    const date = new Date(value);
    const now = new Date();
    return toLocaleString(date, OPTIONS.shortDate) 
      === toLocaleString(subDays(now, 1), OPTIONS.shortDate);
  }

  const dayToMillisecond = (value: number): number => {
    return value * 24 * 60 * 60 * 1000
  }

  const epochToDayMonthLongOnly = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    return toLocaleString(date, OPTIONS.dayMonthLongOnly);
  }

  const epochToDayMonthShortOnly = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    return toLocaleString(date, OPTIONS.dayMonthShortOnly);
  }

  const epochToShortDateFormat = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    return toLocaleString(date, OPTIONS.shortDate);
  };

  const epochToLongDateFormat = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    if (isEpochToday(value)) {
      return $tr("ui.common.today", "Today");
    }
    if (isEpochYesterday(value)) {
      return $tr("ui.common.yesterday", "Yesterday");
    }
    const dateString = toLocaleString(date, OPTIONS.longDate);
    return dateString[0].toLocaleUpperCase() + dateString.slice(1);
  };

  const epochToShortTimeFormat = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    return toLocaleString(date, OPTIONS.shortTime);
  };

  const epochToMonthShortTimeFormat = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    return toLocaleString(date, OPTIONS.monthShortTime);
  };

  const epochToLocalDayStart = (value: number | null): number => {
    if (value == null || !isFinite(value)) {
      return 0;
    }
    const date = new Date(value);
    return date.setHours(0, 0, 0, 0);
  }

  const epochToLocalDayEnd = (value: number | null): number => {
    if (value == null || !isFinite(value)) {
      return 0;
    }
    const date = new Date(value);
    return date.setHours(23, 59, 59, 999);
  }

  const epochToLongTimeFormat = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    if (isEpochToday(value)) {
      return `${$tr("ui.common.today-at", "Today at")} ${toLocaleString(date, OPTIONS.time)}`;
    }
    if (isEpochYesterday(value)) {
      return `${$tr("ui.common.yesterday-at", "Yesterday at")} ${toLocaleString(date, OPTIONS.time)}`;
    }
    const dateString = toLocaleString(date, OPTIONS.longTime);
    return dateString[0].toLocaleUpperCase() + dateString.slice(1);
  };

  const epochToMonthYearOnlyFormat = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    return toLocaleString(date, OPTIONS.monthYearOnly);
  }

  const epochToTimeOnlyFormat = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    return toLocaleString(date, OPTIONS.time);
  };

  const epochToShortTimeOnlyFormat = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    return toLocaleString(date, OPTIONS.shortTimeOnly);
  }

  const epochToWeekNumber = (value: number | null): string => {
    if (value == null || !isFinite(value)) {
      return "";
    }
    const date = new Date(value);
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + 3 - (date.getDay() + 6) % 7);
    const week1 = new Date(date.getFullYear(), 0, 4);
    return `${1 + Math.round(((date.getTime() - week1.getTime()) / 86400000 - 3 + (week1.getDay() + 6) % 7) / 7)}`;
  }

  const todayToEpoch = (): number => {
    return new Date().getTime() + getOffsetDifference();
  };

  const pickerToEpoch = (value: Date | null): number => {
    if (value != null) {
      return value.getTime() - getOffsetDifference(value.getTime());
    }
    return 0;
  };

  const epochToPicker = (value: number | null): Date => {
    if (value != null) {
      return new Date(value + getOffsetDifference(value));
    }
    return new Date(0);
  };

  const epochToPickerHeader = (value: number): { d: number, m: number, y: number } => {
    const date = epochToPicker(value);
    return { d: date.getDate(), m: date.getMonth(), y: date.getFullYear() };
  };

  const millisecondToDay = (value: number): number => {
    return value / 1000 / 60 / 60 / 24;
  }

  const todayToPicker = (): string => {
    const date = addMilliseconds(new Date(), -getMachineOffset());
    date.setSeconds(0, 0);
    return format(date, ISO_FORMAT);
  };

  const yesterdayToPicker = (): string => {
    const yesterday = subDays(new Date(), 1);
    const date = addMilliseconds(yesterday, -getMachineOffset(yesterday.getTime()));
    date.setSeconds(0, 0);
    return format(date, ISO_FORMAT);
  };

  const parseForPicker = (value: string, dateFormat: string = ISO_FORMAT): number | null => {
    // parse the date with the machine's current timezone. The last parameter is used to fill the gaps in the date string
    const dateWithoutCorrection = parse(value, dateFormat, new Date());
    if (!isFinite(dateWithoutCorrection.getTime())) {
      return null;
    }
    // check if the timezone at the time of the date is different from the current machine timezone
    // adjust if needed (this is the case when the date is at summer time and the machine is at winter time, for example)
    const date = addMilliseconds(dateWithoutCorrection, getMachineOffset(dateWithoutCorrection.getTime()));
    return date.getTime();
  };

  const epochToISO = (epoch: number | null): string => {
    if (epoch != null) {
      return format(epoch - getMachineOffset(epoch), ISO_FORMAT);
    }
    return "";
  };

  return {
    todayToEpoch,
    pickerToEpoch,
    dayToMillisecond,
    epochToDayMonthLongOnly,
    epochToPicker,
    epochToPickerHeader,
    epochToLocalDayStart,
    epochToLocalDayEnd,
    epochToLongDateFormat,
    epochToLongTimeFormat,
    epochToMonthYearOnlyFormat,
    epochToShortDateFormat,
    epochToShortTimeFormat,
    epochToDayMonthShortOnly,
    epochToMonthShortTimeFormat,
    epochToShortTimeOnlyFormat,
    epochToTimeOnlyFormat,
    epochToWeekNumber,
    millisecondToDay,
    parseForPicker,
    todayToPicker,
    yesterdayToPicker,
    epochToISO
  };
}