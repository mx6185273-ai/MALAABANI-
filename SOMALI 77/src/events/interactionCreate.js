import colors from 'colors';

export default {
  name: 'interactionCreate',
  async execute(interaction, client) {
    // Handle slash commands
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);

      if (!command) return;

      try {
        console.log(colors.blue(`[COMMAND] ${interaction.user.tag} used /${interaction.commandName}`));
        await command.execute(interaction, client);
      } catch (error) {
        console.error(colors.red(`Error executing command ${interaction.commandName}:`), error);

        const reply = {
          content: `${emojis.error} An error occurred while executing this command.`,
          ephemeral: true,
        };

        if (interaction.replied || interaction.deferred) {
          await interaction.followUp(reply);
        } else {
          await interaction.reply(reply);
        }
      }
    }

    // Handle button interactions
    if (interaction.isButton()) {
      const button = client.buttons.get(interaction.customId);

      if (!button) return;

      try {
        await button.execute(interaction, client);
      } catch (error) {
        console.error(colors.red(`Error handling button ${interaction.customId}:`), error);
      }
    }

    // Handle select menus
    if (interaction.isStringSelectMenu()) {
      // Handle select menu interactions here
    }

    // Handle modals
    if (interaction.isModalSubmit()) {
      const modal = client.modals.get(interaction.customId);

      if (!modal) return;

      try {
        await modal.execute(interaction, client);
      } catch (error) {
        console.error(colors.red(`Error handling modal ${interaction.customId}:`), error);
      }
    }
  },
};
