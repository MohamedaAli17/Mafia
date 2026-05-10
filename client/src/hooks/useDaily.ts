import { useCallback, useRef } from "react";
import DailyIframe from "@daily-co/daily-js";

export function useDaily() {
  const callRef = useRef<ReturnType<typeof DailyIframe.createCallObject> | null>(null);

  const joinRoom = useCallback(async (url: string, token?: string) => {
    const call = DailyIframe.createCallObject();
    callRef.current = call;
    await call.join({ url, token });
  }, []);

  const turnOffCamera = useCallback(async () => {
    await callRef.current?.setLocalVideo(false);
  }, []);

  const turnOnCamera = useCallback(async () => {
    await callRef.current?.setLocalVideo(true);
  }, []);

  const muteMic = useCallback(async () => {
    await callRef.current?.setLocalAudio(false);
  }, []);

  const unmuteMic = useCallback(async () => {
    await callRef.current?.setLocalAudio(true);
  }, []);

  const leaveRoom = useCallback(async () => {
    await callRef.current?.destroy();
    callRef.current = null;
  }, []);

  return { joinRoom, turnOffCamera, turnOnCamera, muteMic, unmuteMic, leaveRoom };
}
