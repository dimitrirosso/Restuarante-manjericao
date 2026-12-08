export interface DaySchedule {
  /** 0 = Domingo, 1 = Segunda, ..., 6 = Sábado */
  dayIndex: number;
  dayName: string;
  shortName: string;
  isOpenDay: boolean;
  openMinutes: number | null;
  closeMinutes: number | null;
  hoursLabel: string;
}

export interface OperatingStatus {
  isOpenNow: boolean;
  todayIndex: number;
  statusLabel: string;
  detailLabel: string;
}

export const OPENING_HOURS: DaySchedule[] = [
  {
    dayIndex: 1,
    dayName: 'Segunda-feira',
    shortName: 'Seg',
    isOpenDay: true,
    openMinutes: 11 * 60 + 30,
    closeMinutes: 14 * 60 + 30,
    hoursLabel: '11:30 às 14:30',
  },
  {
    dayIndex: 2,
    dayName: 'Terça-feira',
    shortName: 'Ter',
    isOpenDay: true,
    openMinutes: 11 * 60 + 30,
    closeMinutes: 14 * 60 + 30,
    hoursLabel: '11:30 às 14:30',
  },
  {
    dayIndex: 3,
    dayName: 'Quarta-feira',
    shortName: 'Qua',
    isOpenDay: true,
    openMinutes: 11 * 60 + 30,
    closeMinutes: 14 * 60 + 30,
    hoursLabel: '11:30 às 14:30',
  },
  {
    dayIndex: 4,
    dayName: 'Quinta-feira',
    shortName: 'Qui',
    isOpenDay: true,
    openMinutes: 11 * 60 + 30,
    closeMinutes: 14 * 60 + 30,
    hoursLabel: '11:30 às 14:30',
  },
  {
    dayIndex: 5,
    dayName: 'Sexta-feira',
    shortName: 'Sex',
    isOpenDay: true,
    openMinutes: 11 * 60 + 30,
    closeMinutes: 14 * 60 + 30,
    hoursLabel: '11:30 às 14:30',
  },
  {
    dayIndex: 6,
    dayName: 'Sábado',
    shortName: 'Sáb',
    isOpenDay: false,
    openMinutes: null,
    closeMinutes: null,
    hoursLabel: 'Fechado',
  },
  {
    dayIndex: 0,
    dayName: 'Domingo',
    shortName: 'Dom',
    isOpenDay: false,
    openMinutes: null,
    closeMinutes: null,
    hoursLabel: 'Fechado',
  },
];

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function getPortoAlegreClock(date: Date): {
  dayIndex: number;
  minutesOfDay: number;
} {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const hour = rawHour === 24 ? 0 : rawHour;

  return {
    dayIndex: WEEKDAY_MAP[weekday] ?? 1,
    minutesOfDay: hour * 60 + minute,
  };
}

export function getOperatingStatusFromClock(
  dayIndex: number,
  minutesOfDay: number
): OperatingStatus {
  const today = OPENING_HOURS.find((item) => item.dayIndex === dayIndex);

  if (!today || !today.isOpenDay || today.openMinutes === null || today.closeMinutes === null) {
    return {
      isOpenNow: false,
      todayIndex: dayIndex,
      statusLabel: 'Fechado hoje',
      detailLabel: 'Atendimento de segunda a sexta, das 11:30 às 14:30.',
    };
  }

  if (minutesOfDay >= today.openMinutes && minutesOfDay < today.closeMinutes) {
    return {
      isOpenNow: true,
      todayIndex: dayIndex,
      statusLabel: 'Aberto agora',
      detailLabel: 'Almoço servido hoje até as 14:30.',
    };
  }

  if (minutesOfDay < today.openMinutes) {
    return {
      isOpenNow: false,
      todayIndex: dayIndex,
      statusLabel: 'Abre hoje às 11:30',
      detailLabel: 'Atendimento até as 14:30.',
    };
  }

  if (dayIndex === 5) {
    return {
      isOpenNow: false,
      todayIndex: dayIndex,
      statusLabel: 'Encerrado por hoje',
      detailLabel: 'Retornamos na segunda-feira, às 11:30.',
    };
  }

  return {
    isOpenNow: false,
    todayIndex: dayIndex,
    statusLabel: 'Encerrado por hoje',
    detailLabel: 'Retornamos amanhã, às 11:30.',
  };
}

export function getOperatingStatus(date: Date = new Date()): OperatingStatus {
  const { dayIndex, minutesOfDay } = getPortoAlegreClock(date);
  return getOperatingStatusFromClock(dayIndex, minutesOfDay);
}
