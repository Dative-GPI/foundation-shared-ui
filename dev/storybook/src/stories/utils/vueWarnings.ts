import { spyOn } from "storybook/test";

// Collecte les avertissements de Vue ("[Vue warn]: …", prop invalide, listener non hérité…) émis
// pendant le rendu et la `play` d'une story. Lancé pour chaque story par `beforeEach` dans `preview.ts`.
export const captureVueWarnings = () => {
  const warn = spyOn(console, "warn");
  return {
    messages: (): string[] => warn.mock.calls
      .map((call) => String(call[0]))
      .filter((message) => message.startsWith("[Vue warn]")),
    restore: (): void => {
      warn.mockRestore();
    }
  };
};
