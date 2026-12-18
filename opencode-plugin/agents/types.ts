export type PermissionEffect = "allow" | "deny" | "ask"

export interface PermissionRule {
  action: string
  resource: string
  effect: PermissionEffect
}

export interface SynapseAgent {
  description: string
  mode: "primary" | "subagent" | "all"
  temperature: number
  permissions: PermissionRule[]
  system: string
}
