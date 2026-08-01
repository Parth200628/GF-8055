"use client";

import { useEffect, useState } from "react";

interface Props {
  onComplete: () => void;
}

export default function SystemCorruption({
  onComplete,
}: Props) {

  const [users, setUsers] = useState("2,381");
  const [revenue, setRevenue] = useState("$83,204");
  const [server, setServer] = useState("Healthy");
  const [memory, setMemory] = useState("26%");

  useEffect(() => {

    setTimeout(() => setUsers("???"), 700);

    setTimeout(() => setRevenue("$∞"), 1200);

    setTimeout(() => setMemory("999%"), 1700);

    setTimeout(() => setServer("CRITICAL FAILURE"), 2200);

    setTimeout(() => {
      onComplete();
    }, 3500);

  }, [onComplete]);

  return (
    <main className="min-h-screen bg-[#0d1117] text-white flex items-center justify-center">

      <div className="w-175 bg-[#161b22] rounded-2xl border border-red-700 p-10">

        <h1 className="text-3xl font-bold text-red-500 mb-8">
          Atlas Dashboard
        </h1>

        <div className="space-y-5 text-xl">

          <p>Users Online : {users}</p>

          <p>Revenue : {revenue}</p>

          <p>Memory : {memory}</p>

          <p>Server : {server}</p>

        </div>

      </div>

    </main>
  );
}