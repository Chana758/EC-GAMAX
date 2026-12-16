import { useEffect, useState, useSyncExternalStore } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { serverState, subscribeServer, waitForServer } from "./wakeServer";

// Portfolio demo: shows the site once the API answers, and a friendly message while the free
// server starts. When it falls asleep later, the open page stays and a small note appears.
const DemoGate = ({ children }) => {
  const state = useSyncExternalStore(subscribeServer, serverState);
  const [opened, setOpened] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    waitForServer().then((ok) => ok && setOpened(true));
  }, []);

  useEffect(() => {
    if (opened || state === "failed") return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [opened, state]);

  const retry = () => {
    setSeconds(0);
    waitForServer().then((ok) => ok && setOpened(true));
  };

  if (opened) {
    return (
      <>
        {children}
        {state === "starting" && (
          <div role="status" className="fixed bottom-6 left-1/2 z-[300] flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-xl print:hidden">
            <Loader2 size={18} className="animate-spin text-orange-500" />
            <span>The demo server is waking up. One moment…</span>
          </div>
        )}
      </>
    );
  }

  // Fills up over a minute, and waits just before the end if the server needs longer
  const progress = Math.min(95, Math.round((seconds / 60) * 95));

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B1020] px-6 text-center text-white">
      <p className="text-4xl font-black italic tracking-tighter">
        GAM<span className="text-orange-500">MAX</span>
      </p>

      {state === "starting" && (
        <div role="status" className="mt-8 max-w-sm">
          <h1 className="text-lg font-bold">Starting the demo server</h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-300">
            This portfolio demo runs on a free server that sleeps when nobody is using it. It is ready in about one minute.
          </p>
          <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-orange-500 transition-[width] duration-1000 ease-linear" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {state === "failed" && (
        <div role="alert" className="mt-8 max-w-sm">
          <h1 className="text-lg font-bold">The demo server did not answer</h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-300">Please check your connection and try again in a moment.</p>
          <button onClick={retry} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-bold hover:bg-orange-500">
            <RefreshCw size={16} /> Try again
          </button>
        </div>
      )}
    </div>
  );
};

export default DemoGate;
