"use client";

import useUser from "@/hooks/useUser";
import { ArrowRight, Globe, Shield, Video } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { v4 as uuid } from "uuid";

export default function Home() {
  const { fullName, setFullName } = useUser();
  const [roomID, setRoomID] = useState("");
  const router = useRouter();

  useEffect(() => {
    setFullName("");
  }, [setFullName]);

  const handleCreateNew = () => {
    const newRoom = uuid().slice(0, 8); // shorter, friendlier room ID
    router.push(`/room/${newRoom}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-indigo-950 to-black text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 md:py-24 lg:py-32 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center max-w-4xl mx-auto space-y-6 md:space-y-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
              Professional video meetings
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-light">
            Crystal-clear video • End-to-end encryption • No downloads required
          </p>

          {/* Trust badges / micro-features */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-6 text-gray-300">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-400" />
              <span>Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-cyan-400" />
              <span>Global low-latency</span>
            </div>
            <div className="flex items-center gap-2">
              <Video className="w-5 h-5 text-blue-400" />
              <span>HD screen sharing</span>
            </div>
          </div>

          {/* Name input – first step */}
          <div className="mt-12 max-w-md mx-auto">
            <input
              id="name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className="w-full px-6 py-5 bg-gray-900/60 border border-gray-700/80 rounded-2xl text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40 outline-none transition-all duration-300 text-xl shadow-inner"
            />
          </div>

          {/* Join / Create – appears after name is entered */}
          {fullName.trim().length >= 2 && (
            <div className="mt-10 w-full max-w-lg mx-auto space-y-6 animate-fade-in">
              {/* Join room */}
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="text"
                  value={roomID}
                  onChange={(e) => setRoomID(e.target.value.trim())}
                  placeholder="Enter room code"
                  className="flex-1 px-6 py-5 bg-gray-900/60 border border-gray-700/80 rounded-2xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 outline-none transition-all duration-300 text-xl"
                />

                <button
                  onClick={() =>
                    roomID.trim() && router.push(`/room/${roomID}`)
                  }
                  disabled={!roomID.trim()}
                  className="group flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 rounded-2xl font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg min-w-[160px]"
                >
                  Join Room
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

              {/* Create new meeting */}
              <div className="text-center pt-4">
                <button
                  onClick={handleCreateNew}
                  className="inline-flex items-center gap-3 text-xl font-medium text-cyan-400 hover:text-cyan-300 transition-colors group"
                >
                  <Video className="w-6 h-6" />
                  Start a new meeting
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Subtle footer tagline */}
        <p className="mt-20 text-sm md:text-base text-gray-500/80 font-light">
          Edoc Video — Secure • Fast • Built for teams
        </p>
      </div>
    </div>
  );
}
