"use client";

import { useScrollCraft } from "@/lib/useScrollCraft";
import { useCallback, useRef } from "react";
import { ListProject } from "./_components";
import "./styles.css";

export const Project = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const scApiRef = useScrollCraft(rootRef, []);

  const handleLayoutChange = useCallback(() => {
    scApiRef.current?.layout();
  }, [scApiRef]);

  return (
    <div ref={rootRef} className="projects-page">
      <div data-sc-progress aria-hidden="true" />
      <div className="sc-wrap pb-24">
        <ListProject onFilterChange={handleLayoutChange} />
      </div>
    </div>
  );
};
