"use client";

import { useEffect, useState } from "react";
import ErrorPopup from "../error/ErrorPopup";
import Notification from "./Notification";

import {
  BarChart3,
  Users,
  FolderKanban,
  Bell,
  Settings,
  Home,
} from "lucide-react";

interface FakeDashboardProps {
  onCrash: () => void;
}

export default function FakeDashboard({
  onCrash,
}: FakeDashboardProps) {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationText, setNotificationText] = useState("");
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const messages = [
      "Connected to Server ✓",
      "Analytics Loaded ✓",
      "Sync Complete ✓",
      "Memory Usage Increasing...",
    ];

    let index = 0;

    // Show first notification
// Show first notification
const firstNotification = setTimeout(() => {
  setNotificationText(messages[0]);
  setShowNotification(true);

  setTimeout(() => {
    setShowNotification(false);
  }, 1800);
}, 100);

    const notificationTimer = setInterval(() => {
      index++;

      if (index < messages.length) {
        setNotificationText(messages[index]);
        setShowNotification(true);

        setTimeout(() => {
          setShowNotification(false);
        }, 1800);
      }
    }, 2500);

    // Show popup after 9 seconds
    const errorTimer = setTimeout(() => {
      setShowError(true);
    }, 9000);

    return () => {
      clearInterval(notificationTimer);
      clearTimeout(errorTimer);
      clearTimeout(firstNotification);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#0d1117] text-white flex">
      {/* Sidebar */}

      <aside className="w-64 bg-[#161b22] border-r border-gray-800 p-6">
        <h1 className="text-2xl font-bold text-cyan-400 mb-10">
          Nexus
        </h1>

        <nav className="space-y-6">
          <div className="flex items-center gap-3 text-cyan-400">
            <Home size={20} />
            Dashboard
          </div>

          <div className="flex items-center gap-3 text-gray-400">
            <Users size={20} />
            Users
          </div>

          <div className="flex items-center gap-3 text-gray-400">
            <FolderKanban size={20} />
            Projects
          </div>

          <div className="flex items-center gap-3 text-gray-400">
            <BarChart3 size={20} />
            Analytics
          </div>

          <div className="flex items-center gap-3 text-gray-400">
            <Bell size={20} />
            Notifications
          </div>

          <div className="flex items-center gap-3 text-gray-400">
            <Settings size={20} />
            Settings
          </div>
        </nav>
      </aside>

      {/* Main Content */}

      <section className="flex-1 p-10">
        <h2 className="text-4xl font-bold mb-10">
          Dashboard
        </h2>

        <div className="grid grid-cols-4 gap-6">
          <Card
            title="Users Online"
            value="2,381"
          />

          <Card
            title="Projects"
            value="14"
          />

          <Card
            title="Revenue"
            value="$83,204"
          />

          <Card
            title="Server"
            value="Healthy"
          />
        </div>

        <div className="mt-10 rounded-2xl bg-[#161b22] border border-gray-800 p-8">
          <h3 className="text-xl font-semibold mb-6">
            Weekly Analytics
          </h3>

          <div className="flex items-end gap-4 h-64">
            {[40, 70, 60, 90, 75, 100, 85].map((height, index) => (
              <div
                key={index}
                className="flex-1 bg-cyan-400 rounded-t-xl transition-all duration-500"
                style={{
                  height: `${height}%`,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Notification */}

      <Notification
        show={showNotification}
        message={notificationText}
      />

      {/* Error Popup */}

      {showError && (
        <ErrorPopup
          onContinue={onCrash}
        />
      )}
    </main>
  );
}

function Card({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6">
      <p className="text-gray-400">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-3">
        {value}
      </h3>
    </div>
  );
}