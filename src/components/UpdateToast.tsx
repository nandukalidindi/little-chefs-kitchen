import { useEffect, useState } from "react";
import { UPDATE_EVENT } from "../lib/updates";

export function UpdateToast() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const show = () => setReady(true);
    window.addEventListener(UPDATE_EVENT, show);
    return () => window.removeEventListener(UPDATE_EVENT, show);
  }, []);

  if (!ready) return null;

  return (
    <button type="button" className="update-toast" onClick={() => window.location.reload()}>
      Fresh recipes are ready — tap to update
    </button>
  );
}
