import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { User } from '../../database/models/User.js';
import { Guild } from '../../database/models/Guild.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';

export default {
  data: new SlashCommandBuilder()
    .setName('unjail')
    .setDescription('Unjail a member')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(option =>
      option
        .setName('member')
        .setDescription('The member to unjail')
        .setRequired(true)
    ),

  async execute(interaction) {
    const targetUser = interaction.options.getUser('member');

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

    try {
      // Get guild settings
      const guildData = await Guild.findOne({ guildId: interaction.guild.id });

      if (!guildData || !guildData.jailRole) {
        return interaction.reply({
          embeds: [{
            color: botConfig.colors.error,
            description: `${emojis.error} Jail role not configured.`,
          }],
          ephemeral: true,
        });
      }

      const jailRole = interaction.guild.roles.cache.get(guildData.jailRole);

      if (!jailRole) {
        return interaction.reply({
          embeds: [{
            color: botConfig.colors.error,
            description: `${emojis.error} Jail role not found in this server.`,
          }],
          ephemeral: true,
        });
      }

      // Remove jail role
      await member.roles.remove(jailRole);

      // Update user
      await User.findOneAndUpdate(
        { userId: targetUser.id, guildId: interaction.guild.id },
        { jailed: false },
        { upsert: true }
      );

      const unjailEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.success)
        .setTitle(`${emojis.unlock} Member Unjailed`)
        .addFields(
          { name: 'Member', value: `${targetUser} (${targetUser.id})`, inline: true },
          { name: 'Moderator', value: `${interaction.user}`, inline: true }
        )
        .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL() })
        .setTimestamp();

      await interaction.reply({ embeds: [unjailEmbed] });
    } catch (error) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Failed to unjail the member: ${error.message}`,
        }],
        ephemeral: true,
      });
    }
  },
};
