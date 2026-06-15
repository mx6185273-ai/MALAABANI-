import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { User } from '../../database/models/User.js';
import { Warning } from '../../database/models/Warning.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';
import { v4 as uuidv4 } from 'uuid';

export default {
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Warn a member')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(option =>
      option
        .setName('member')
        .setDescription('The member to warn')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('reason')
        .setDescription('Reason for the warning')
        .setRequired(true)
    ),

  async execute(interaction) {
    const targetUser = interaction.options.getUser('member');
    const reason = interaction.options.getString('reason');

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
      // Create warning
      const warningId = uuidv4();
      await Warning.create({
        warningId,
        guildId: interaction.guild.id,
        userId: targetUser.id,
        username: targetUser.username,
        reason,
        moderatorId: interaction.user.id,
        moderatorUsername: interaction.user.username,
      });

      // Update user document
      const userData = await User.findOneAndUpdate(
        { userId: targetUser.id, guildId: interaction.guild.id },
        { $inc: { warnings: 1 } },
        { upsert: true, new: true }
      );

      const warnEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.warning)
        .setTitle(`${emojis.warn} Member Warned`)
        .addFields(
          { name: 'Member', value: `${targetUser} (${targetUser.id})`, inline: true },
          { name: 'Moderator', value: `${interaction.user}`, inline: true },
          { name: 'Warnings', value: `${userData.warnings}/3`, inline: true },
          { name: 'Reason', value: reason, inline: false }
        )
        .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL() })
        .setTimestamp();

      await interaction.reply({ embeds: [warnEmbed] });

      // Try to send DM to the user
      try {
        await targetUser.send({
          embeds: [{
            color: botConfig.colors.warning,
            description: `You have been warned in **${interaction.guild.name}**\n**Reason:** ${reason}\n**Warnings:** ${userData.warnings}/3`,
          }],
        });
      } catch (err) {
        // User might have DMs disabled
      }
    } catch (error) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Failed to warn the member: ${error.message}`,
        }],
        ephemeral: true,
      });
    }
  },
};
