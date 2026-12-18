"use client";

import { useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function OrdersRealtime({ onNew }: { onNew: () => void }) {
  useEffect(() => {
    const channel = supabase
      .channel("orders-channel")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "orders" },
        (payload) => {
          console.log("New order:", payload.new);
          onNew();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [onNew]);

  return null;
}