import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { User } from '../../database/models/User.js';
import { Guild } from '../../database/models/Guild.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';

export default {
  data: new SlashCommandBuilder()
    .setName('jail')
    .setDescription('Jail a member')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(option =>
      option
        .setName('member')
        .setDescription('The member to jail')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('reason')
        .setDescription('Reason for jailing')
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

    try {
      // Get guild settings
      const guildData = await Guild.findOne({ guildId: interaction.guild.id });

      if (!guildData || !guildData.jailRole) {
        return interaction.reply({
          embeds: [{
            color: botConfig.colors.error,
            description: `${emojis.error} Jail role not configured. Please set it up in the dashboard.`,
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

      // Add jail role
      await member.roles.add(jailRole);

      // Update user
      await User.findOneAndUpdate(
        { userId: targetUser.id, guildId: interaction.guild.id },
        { jailed: true },
        { upsert: true }
      );

      const jailEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.error)
        .setTitle(`${emojis.jail} Member Jailed`)
        .addFields(
          { name: 'Member', value: `${targetUser} (${targetUser.id})`, inline: true },
          { name: 'Moderator', value: `${interaction.user}`, inline: true },
          { name: 'Reason', value: reason, inline: false }
        )
        .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL() })
        .setTimestamp();

      await interaction.reply({ embeds: [jailEmbed] });
    } catch (error) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Failed to jail the member: ${error.message}`,
        }],
        ephemeral: true,
      });
    }
  },
};
