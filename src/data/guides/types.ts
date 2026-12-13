import type { Step } from "../../types";

export type Guide = {
  equipment: string[];
  prep: string[];
  total: string;
  handsOn: string;
  mistakes: string[];
  steps: Step[];
};
