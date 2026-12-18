"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SettingsPage() {
  const defaultSettings = [
    { key: "hero_text", value: "uniqueholic" },
    { key: "hero_subtext", value: "Y2K Accessories" },
    { key: "delivery_charge_inside", value: "80" },
    { key: "delivery_charge_outside", value: "150" },
    { key: "contact_phone", value: "+880 1700 000000" },
    { key: "contact_email", value: "support@dhakaiy2k.com" },
  ];

  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchSettings = async () => {
    setLoading(true);
    const { data } = await supabase.from("site_settings").select("*");
    if (data && data.length > 0) {
      const merged = defaultSettings.map(def => {
        const found = data.find(d => d.key === def.key);
        return found ? { key: found.key, value: found.value } : def;
      });
      setSettings(merged);
    }
    setLoading(false);
  };

  useEffect(() => { fetchSettings(); }, []);

  const handleChange = (key: string, value: string) => {
    setSettings(prev => prev.map(s => (s.key === key ? { ...s, value } : s)));
  };

  const handleSave = async () => {
    setMessage("Saving...");
    try {
      for (const setting of settings) {
        const { error } = await supabase.from("site_settings").update({ value: setting.value }).eq("key", setting.key);
        if (error) throw error;
      }
      setMessage("Settings saved successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err: any) {
      setMessage("Error: " + err.message);
    }
  };

  const labels: Record<string, string> = {
    hero_text: "Hero Text (Main Headline)",
    hero_subtext: "Hero Subtext",
    delivery_charge_inside: "Delivery Charge — Inside Dhaka (৳)",
    delivery_charge_outside: "Delivery Charge — Outside Dhaka (৳)",
    contact_phone: "Contact Phone",
    contact_email: "Contact Email",
  };

  return (
    <div className="w-full max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-3xl md:text-4xl text-offwhite">SITE <span className="text-red-glow">SETTINGS</span></h1>
        <p className="text-gray-500 text-sm mt-1">Configure your store's global settings</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => <div key={i} className="h-16 bg-[#0a0a0a] border border-gray-800 animate-pulse rounded-lg" />)}
        </div>
      ) : (
        <div className="bg-gradient-to-br from-[#0f0f0f] to-[#0a0a0a] border border-gray-800 p-5 md:p-8 space-y-6 rounded-lg">
          {settings.map((s) => (
            <div key={s.key}>
              <label className="block text-xs font-bold tracking-widest text-gray-400 mb-2 uppercase">
                {labels[s.key] || s.key.replace(/_/g, " ")}
              </label>
              <input
                type="text"
                value={s.value}
                onChange={(e) => handleChange(s.key, e.target.value)}
                className="w-full bg-bg border border-gray-700 p-3 text-offwhite focus:border-red-glow outline-none transition rounded"
              />
            </div>
          ))}

          <button onClick={handleSave} className="w-full bg-gradient-to-r from-red-main to-red-glow text-offwhite font-display tracking-widest py-4 hover:opacity-90 transition rounded-lg">
            SAVE SETTINGS
          </button>

          {message && (
            <p className={`text-sm text-center ${message.includes("Error") ? "text-red-500" : "text-green-500"}`}>
              {message}
            </p>
          )}
        </div>
      )}
    </div>
  );
}