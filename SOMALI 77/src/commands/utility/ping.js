import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import botConfig from '../../../config/bot.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check bot latency'),

  async execute(interaction) {
    const msg = await interaction.deferReply({ fetchReply: true });

    const pingEmbed = new EmbedBuilder()
      .setColor(botConfig.colors.accent)
      .setTitle('🏓 Pong!')
      .addFields(
        { name: 'Bot Latency', value: `${msg.createdTimestamp - interaction.createdTimestamp}ms`, inline: true },
        { name: 'API Latency', value: `${Math.round(interaction.client.ws.ping)}ms`, inline: true }
      )
      .setFooter({ text: 'POWER BOT' });

    await interaction.editReply({ embeds: [pingEmbed] });
  },
};
