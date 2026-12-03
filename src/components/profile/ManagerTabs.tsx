"use client";

import ProfileBookings from "@/components/bookings/ProfileBookings";
import ManagerVenues from "@/components/profile/ManagerVenues";
import NextLink from "next/link";
import { useState } from "react";

const tabs = [
  { id: "venues", label: "My venues" },
  { id: "bookings", label: "My bookings" },
] as const;

type TabId = (typeof tabs)[number]["id"];

/**
 * Tabs for a venue manager's profile: their venues and their own bookings.
 */
export default function ManagerTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("venues");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div role="tablist" aria-label="Profile sections" className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls="profile-panel"
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 px-4 py-2 text-sm ${
                activeTab === tab.id
                  ? "border-coastal text-navy font-medium"
                  : "text-muted border-sand"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {activeTab === "venues" && (
          <NextLink
            href="/venues/create"
            className="bg-coastal rounded-lg px-4 py-3 text-sm font-medium text-white"
          >
            Create venue
          </NextLink>
        )}
      </div>
      <div role="tabpanel" id="profile-panel" aria-labelledby={`tab-${activeTab}`}>
        {activeTab === "venues" ? <ManagerVenues /> : <ProfileBookings />}
      </div>
    </div>
  );
}
