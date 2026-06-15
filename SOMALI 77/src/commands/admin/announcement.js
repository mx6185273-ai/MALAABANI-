import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';

export default {
  data: new SlashCommandBuilder()
    .setName('announcement')
    .setDescription('Send an announcement to the server')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addChannelOption(option =>
      option
        .setName('channel')
        .setDescription('Channel to send the announcement to')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('title')
        .setDescription('Title of the announcement')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('description')
        .setDescription('Description of the announcement')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('color')
        .setDescription('Color (primary, accent, secondary, success, error)')
        .setRequired(false)
        .addChoices(
          { name: 'Primary', value: 'primary' },
          { name: 'Accent', value: 'accent' },
          { name: 'Secondary', value: 'secondary' },
          { name: 'Success', value: 'success' },
          { name: 'Error', value: 'error' }
        )
    ),

  async execute(interaction) {
    const channel = interaction.options.getChannel('channel');
    const title = interaction.options.getString('title');
    const description = interaction.options.getString('description');
    const colorChoice = interaction.options.getString('color') || 'accent';

    const colorMap = {
      primary: botConfig.colors.primary,
      accent: botConfig.colors.accent,
      secondary: botConfig.colors.secondary,
      success: botConfig.colors.success,
      error: botConfig.colors.error,
    };

    const announcementEmbed = new EmbedBuilder()
      .setColor(colorMap[colorChoice])
      .setTitle(`📢 ${title}`)
      .setDescription(description)
      .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL() })
      .setTimestamp();

    try {
      await channel.send({ embeds: [announcementEmbed] });

      const confirmEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.success)
        .setDescription(`${emojis.success} Announcement sent to ${channel}`);

      await interaction.reply({ embeds: [confirmEmbed], ephemeral: true });
    } catch (error) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Failed to send announcement: ${error.message}`,
        }],
        ephemeral: true,
      });
    }
  },
};
