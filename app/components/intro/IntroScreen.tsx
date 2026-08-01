"use client";

interface IntroScreenProps {
  onStart: () => void;
}

export default function IntroScreen({
  onStart,
}: IntroScreenProps) {
  return (
    <main className="min-h-screen bg-[#0d1117] flex items-center justify-center text-white px-6">

      <div className="max-w-xl w-full bg-[#161b22] border border-gray-700 rounded-2xl p-10 shadow-2xl">

        <h1 className="text-4xl font-bold text-cyan-400 mb-6">
          Professional Dashboard
        </h1>

        <p className="text-gray-300 leading-8 text-lg">
          DEVCOLLAB TESTING WEB
        </p>

        <p className="text-gray-400 mt-4 leading-8">
          This is a Professional Dashboard Testing application <br></br>
          Please start testing.
        </p>

       

        <button
          onClick={onStart}
          className="mt-10 w-full bg-cyan-500 hover:bg-cyan-400 transition rounded-xl py-4 text-black font-bold text-lg"
        >
          Start Testing →
        </button>

      </div>

    </main>
  );
}