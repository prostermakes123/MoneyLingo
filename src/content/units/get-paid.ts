import type { Unit } from "../schema";
import { section1 } from "./get-paid-section-1";
import { section2 } from "./get-paid-section-2";
import { section3 } from "./get-paid-section-3";

export const getPaid: Unit = {
  slug: "get-paid",
  title: "Get Paid",
  summary: "Land a real job, read your paycheck and know where every dollar went.",
  color: "#FF9EC4",
  icon: "briefcase",
  sections: [section1, section2, section3],
};
