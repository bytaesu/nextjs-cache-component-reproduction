"use client";

import { useEffect, useState } from "react";

export function Burst() {
  const [log, setLog] = useState("reproducing…");

  useEffect(() => {
    (async () => {
      const hit = (q: string) =>
        fetch(`/?${q}`, { cache: "no-store" })
          .then((r) => String(r.status))
          .catch(() => "ERR");

      const burst = await Promise.all(
        Array.from({ length: 12 }, (_, i) => hit(`b=${i}`)),
      );
      const after = await hit("after=1");
      setLog(`burst=[${burst.join(",")}]  after=${after}`);
    })();
  }, []);

  return (
    <pre>
      {log}
      {"\n"}workerd: a 500 appears (worker hangs). Node: all 200.
    </pre>
  );
}
