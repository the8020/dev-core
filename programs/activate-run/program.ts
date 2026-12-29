import { activationInput } from "../../src/commands.ts";
import { development } from "../../src/development.ts";

export default function activationRun(...args: string[]) {
  return development.activate.run(activationInput(args, true))
    .then((activation) => ({ activation }));
}
