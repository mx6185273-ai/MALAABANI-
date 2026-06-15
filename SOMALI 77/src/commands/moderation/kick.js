import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';

export default {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick a member from the server')
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
    .addUserOption(option =>
      option
        .setName('member')
        .setDescription('The member to kick')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('reason')
        .setDescription('Reason for the kick')
        .setRequired(false)
    ),

  async execute(interaction) {
    const targetUser = interaction.options.getUser('member');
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

    // Check permissions
    if (member.roles.highest.position >= interaction.member.roles.highest.position) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} You cannot kick this member as their role is equal or higher than yours.`,
        }],
        ephemeral: true,
      });
    }

    try {
      await member.kick(reason);

      const kickEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.warning)
        .setTitle(`${emojis.kick} Member Kicked`)
        .addFields(
          { name: 'Member', value: `${targetUser} (${targetUser.id})`, inline: true },
          { name: 'Moderator', value: `${interaction.user}`, inline: true },
          { name: 'Reason', value: reason, inline: false }
        )
        .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL() })
        .setTimestamp();

      await interaction.reply({ embeds: [kickEmbed] });

      // Try to send DM to the user
      try {
        await targetUser.send({
          embeds: [{
            color: botConfig.colors.warning,
            description: `You have been kicked from **${interaction.guild.name}**\n**Reason:** ${reason}`,
          }],
        });
      } catch (err) {
        // User might have DMs disabled
      }
    } catch (error) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Failed to kick the member: ${error.message}`,
        }],
        ephemeral: true,
      });
    }
  },
};
