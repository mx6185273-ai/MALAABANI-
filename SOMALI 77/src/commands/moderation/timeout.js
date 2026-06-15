import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits, time } from 'discord.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';

export default {
  data: new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('Timeout a member')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(option =>
      option
        .setName('member')
        .setDescription('The member to timeout')
        .setRequired(true)
    )
    .addIntegerOption(option =>
      option
        .setName('duration')
        .setDescription('Duration in minutes (max 40320)')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('reason')
        .setDescription('Reason for the timeout')
        .setRequired(false)
    ),

  async execute(interaction) {
    const targetUser = interaction.options.getUser('member');
    const duration = interaction.options.getInteger('duration');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    const member = await interaction.guild.members.fetch(targetUser.id).catch(() => null);

    if (!member) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Member not found in this server.`,
        }],
        ephemeral: true,
      });
    }

    // Check duration
    if (duration < 1 || duration > 40320) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Duration must be between 1 and 40320 minutes.`,
        }],
        ephemeral: true,
      });
    }

    try {
      await member.timeout(duration * 60 * 1000, reason);

      const timeoutEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.warning)
        .setTitle(`${emojis.timeout} Member Timed Out`)
        .addFields(
          { name: 'Member', value: `${targetUser} (${targetUser.id})`, inline: true },
          { name: 'Moderator', value: `${interaction.user}`, inline: true },
          { name: 'Duration', value: `${duration} minutes`, inline: true },
          { name: 'Reason', value: reason, inline: false }
        )
        .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL() })
        .setTimestamp();

      await interaction.reply({ embeds: [timeoutEmbed] });

      // Try to send DM to the user
      try {
        await targetUser.send({
          embeds: [{
            color: botConfig.colors.warning,
            description: `You have been timed out in **${interaction.guild.name}** for ${duration} minutes\n**Reason:** ${reason}`,
          }],
        });
      } catch (err) {
        // User might have DMs disabled
      }
    } catch (error) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Failed to timeout the member: ${error.message}`,
        }],
        ephemeral: true,
      });
    }
  },
};
