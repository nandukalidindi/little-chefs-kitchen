import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { RECIPES } from "../data/recipes";
import { useKitchen } from "../state/Kitchen";
import { APP_VERSION } from "../version";

export function SettingsPage() {
  const kitchen = useKitchen();
  const [message, setMessage] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    document.title = "Settings · Little Chef";
  }, []);

  useEffect(() => {
    if (!armed) return;
    const timeout = window.setTimeout(() => setArmed(false), 4000);
    return () => window.clearTimeout(timeout);
  }, [armed]);

  function exportBackup() {
    const payload = kitchen.exportBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `little-chef-${payload.exportedAt.slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Backup downloaded. Keep that file somewhere safe.");
  }

  async function importFile(file: File) {
    try {
      const parsed: unknown = JSON.parse(await file.text());
      const error = kitchen.importBackup(parsed);
      setMessage(error ?? "Imported. What's saved on this phone was replaced with the file.");
    } catch {
      setMessage("That file isn't JSON this app can read.");
    }
  }

  return (
    <div className="page">
      <header className="px-4 pt-safe">
        <p className="eyebrow">On this phone</p>
        <h1 className="display">
          A copy for <em>safekeeping</em>
        </h1>
        <p className="lede">
          Favorites, ratings, notes, made-it history, the week, and grocery checks live in this browser. Nothing is sent anywhere. Export a
          copy before you clear Safari data or switch phones.
        </p>
      </header>

      <div className="stack">
        {message ? <p className="panel">{message}</p> : null}
        <button type="button" className="btn btn-primary btn-block" onClick={exportBackup}>
          Export backup
        </button>
        <label className="btn btn-ghost btn-block file-btn">
          Import backup
          <input
            type="file"
            accept="application/json,.json"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void importFile(file);
            }}
          />
        </label>
        <button
          type="button"
          className="btn btn-ghost btn-block"
          onClick={() => {
            kitchen.resetPlanner();
            setMessage("Week reset to the suggested rotation. Grocery checks were cleared.");
          }}
        >
          Reset the suggested week
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-block"
          onClick={() => {
            if (!armed) {
              setArmed(true);
              setMessage("Tap again to erase favorites, ratings, notes, and history on this phone.");
              return;
            }
            kitchen.erasePersonal();
            setArmed(false);
            setMessage("Personal notes and ratings were erased. The week is unchanged.");
          }}
        >
          {armed ? "Tap again to erase" : "Erase notes and ratings"}
        </button>
        <Link to="/more" className="text-link">
          Back to More
        </Link>
      </div>

      <section className="panel">
        <p className="kicker">Install on iPhone</p>
        <p>Open this site in Safari, tap the Share button, then Add to Home Screen. The icon launches full screen, with its own status bar.</p>
      </section>

      <footer className="app-meta">
        <p>
          Version {APP_VERSION} · {RECIPES.length} recipes
        </p>
      </footer>
    </div>
  );
}
