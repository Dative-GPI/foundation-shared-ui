import { expect, spyOn, waitFor } from "storybook/test";

// Bouton lecture de FSPlayButtons : une icône seule, sans nom accessible ; on le trouve par son icône.
export const findPlayButton = (canvasElement: HTMLElement): Promise<HTMLElement> =>
  waitFor(() => {
    const button = canvasElement.querySelector(".mdi-play")?.closest<HTMLElement>("button, .fs-card-wrapper");
    expect(button).toBeTruthy();
    return button!;
  });

// Suit les minuteurs de lecture (setInterval de 50 ms, la durée d'étape des stories) :
// `timers()` donne ceux qui ont été lancés et ceux qui ont été arrêtés par clearInterval.
export const spyOnPlayback = (stepDuration = 50) => {
  const setIntervalSpy = spyOn(window, "setInterval");
  const clearIntervalSpy = spyOn(window, "clearInterval");
  return {
    timers: () => ({
      started: setIntervalSpy.mock.calls
        .map((call, index) => ({ delay: call[1], id: setIntervalSpy.mock.results[index]?.value }))
        .filter((timer) => timer.delay === stepDuration)
        .map((timer) => timer.id),
      stopped: clearIntervalSpy.mock.calls.map((call) => call[0])
    }),
    restore: (): void => {
      setIntervalSpy.mockRestore();
      clearIntervalSpy.mockRestore();
    }
  };
};
