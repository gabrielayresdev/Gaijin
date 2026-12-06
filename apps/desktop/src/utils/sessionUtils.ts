import { format, isThisYear, isToday, isYesterday } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Session } from "../contexts/sessions-context";

abstract class SessionUtils {
  static formatDuration(seconds: number): string {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    if (h === 0) return `${m}min ${s}s`;
    return `${h}h ${m}min ${s}s`;
  }

  static formatDate(date: Date): string {
    if (isToday(date)) return "hoje";
    if (isYesterday(date)) return "ontem";

    if (isThisYear(date)) {
      return format(date, "d 'de' MMMM", { locale: ptBR });
    }

    return format(date, "d 'de' MMMM de yyyy", { locale: ptBR });
  }

  static getSessionStatus(session: Session) {
    switch (session.status) {
      case "ended":
        return {
          label: "Aguardando",
          type: "waiting" as const,
          buttonLabel: "Abrir",
        };
      case "recording":
        return {
          label: "● Gravando",
          type: "recording" as const,
          buttonLabel: "Abrir",
        };
    }
  }
}

export { SessionUtils };
