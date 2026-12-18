import type { SynapseAgent } from "./types"
import { createSynapse } from "./src/synapse"
import { createOracle } from "./src/oracle"
import { createAres } from "./src/ares"
import { createInspector } from "./src/inspector"

export function createSynapseTeam(): { [key: string]: SynapseAgent } {
  return {
    synapse: createSynapse(),
    oracle: createOracle(),
    ares: createAres(),
    inspector: createInspector(),
  }
}
