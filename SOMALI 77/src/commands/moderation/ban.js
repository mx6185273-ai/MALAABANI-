import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { User } from '../../database/models/User.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban a member from the server')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addUserOption(option =>
      option
        .setName('member')
        .setDescription('The member to ban')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('reason')
        .setDescription('Reason for the ban')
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
          description: `${emojis.error} You cannot ban this member as their role is equal or higher than yours.`,
        }],
        ephemeral: true,
      });
    }

    try {
      await interaction.guild.members.ban(targetUser, { reason });

      const banEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.error)
        .setTitle(`${emojis.ban} Member Banned`)
        .addFields(
          { name: 'Member', value: `${targetUser} (${targetUser.id})`, inline: true },
          { name: 'Moderator', value: `${interaction.user}`, inline: true },
          { name: 'Reason', value: reason, inline: false }
        )
        .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL() })
        .setTimestamp();

      await interaction.reply({ embeds: [banEmbed] });

      // Try to send DM to the user
      try {
        await targetUser.send({
          embeds: [{
            color: botConfig.colors.error,
            description: `You have been banned from **${interaction.guild.name}**\n**Reason:** ${reason}`,
          }],
        });
      } catch (err) {
        // User might have DMs disabled
      }
    } catch (error) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Failed to ban the member: ${error.message}`,
        }],
        ephemeral: true,
      });
    }
  },
};
