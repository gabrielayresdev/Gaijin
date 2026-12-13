import React from "react";
import { useSessions } from "../../../contexts/sessions-context";
import { useToast } from "../../../contexts/toast-context";
import { detectLanguage } from "../../../services/whisper";
import type { Session } from "../../../types/session";
import { getSessionStatus, isFullyClassified } from "../../../utils/session";

export function useLanguageDetection(session: Session) {
  const { loadSessions } = useSessions();
  const toast = useToast();
  const [detecting, setDetecting] = React.useState(false);
  const recording = getSessionStatus(session).type === "recording";

  React.useEffect(() => {
    if (isFullyClassified(session) || recording) return;

    setDetecting(true);
    detectLanguage(session.id)
      .then((data) => {
        if (data.length > 0) {
          loadSessions();
        }
      })
      .catch((error) => {
        console.error(error);
        toast.error("Não foi possível detectar o idioma");
      })
      .finally(() => setDetecting(false));
  }, [session.id, recording]);

  return { detecting };
}
