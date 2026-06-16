import { Suspense } from "react";
import { connection } from "next/server";
import { Burst } from "./burst";

async function Probe() {
  await connection(); // run at request time
  await import("./_probe"); // tracked dynamic import -> global moduleLoadingSignal
  return <p>ok</p>;
}

export default function Page() {
  return (
    <>
      <Suspense fallback={<p>loading…</p>}>
        <Probe />
      </Suspense>
      <Burst />
    </>
  );
}
