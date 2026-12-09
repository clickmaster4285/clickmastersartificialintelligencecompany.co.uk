"use client";
// Records the visitor's first landing page, referrer and UTM tags (see app/lib/lead-attribution.js)
// so enquiries sent to the CRM show where the lead came from. Renders nothing.
import { useEffect } from "react";
import { captureAttribution } from "../lib/lead-attribution";

export default function LeadAttribution() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
