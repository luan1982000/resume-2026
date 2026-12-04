"use client";

import { ReactNode } from "react";
import { HomeLayout } from "./HomeLayout";

export const MainLayout = ({ children }: { children: ReactNode }) => {
  return <HomeLayout>{children}</HomeLayout>;
};
