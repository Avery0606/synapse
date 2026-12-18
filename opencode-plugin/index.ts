import { Plugin } from "@opencode/plugin"
import { createSynapseTeam } from "./agents"
import { SynapseCommand } from "./commands"
import { expandCommandTemplate } from "./commands/expand"

const team = createSynapseTeam()

export default Plugin.define({
  id: "synapse",
  async setup(ctx) {
    await ctx.agent.transform((editor) => {
      for (const [name, member] of Object.entries(team)) {
        editor.update(name, (agent) => {
          agent.description = member.description
          agent.mode = member.mode
          agent.system = member.system
          agent.permissions = [...agent.permissions, ...member.permissions]
        })
      }
    })

    await ctx.session.hook("context", (event) => {
      const member = team[event.agent]
      if (member) event.options.temperature = member.temperature
    })

    await ctx.command.transform((editor) => {
      for (const [name, command] of Object.entries(SynapseCommand)) {
        editor.add({
          name,
          description: command.description,
          execute: async ({ sessionID, prompt, delivery }) => {
            await ctx.session.prompt({
              ...prompt,
              sessionID,
              text: expandCommandTemplate(command.template, prompt.text ?? ""),
              delivery,
            })
          },
        })
      }
    })
  },
})
