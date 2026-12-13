import type { Fieldwork } from "./types.ts";
import { guides as launch } from "./launch.ts";
import { guides as models } from "./models.ts";
import { guides as applications } from "./applications.ts";
import { guides as strategy } from "./strategy.ts";
import { guides as autonomous } from "./autonomous.ts";
import { guides as governance } from "./governance.ts";
import { guides as platform } from "./platform.ts";

export const fieldwork: Record<string, Fieldwork> = {
  ...launch, ...models, ...applications, ...strategy, ...autonomous, ...governance, ...platform,
};
