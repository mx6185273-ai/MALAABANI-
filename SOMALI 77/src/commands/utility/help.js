import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';

export default {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show all available commands')
    .addStringOption(option =>
      option
        .setName('category')
        .setDescription('Command category')
        .setRequired(false)
        .addChoices(
          { name: 'Moderation', value: 'moderation' },
          { name: 'Tickets', value: 'tickets' },
          { name: 'Admin', value: 'admin' },
          { name: 'Utility', value: 'utility' }
        )
    ),

  async execute(interaction) {
    const category = interaction.options.getString('category');

    const helpEmbeds = {
      moderation: new EmbedBuilder()
        .setColor(botConfig.colors.accent)
        .setTitle(`${emojis.ban} Moderation Commands`)
        .addFields(
          { name: '/ban', value: 'Ban a member from the server', inline: false },
          { name: '/unban', value: 'Unban a member from the server', inline: false },
          { name: '/kick', value: 'Kick a member from the server', inline: false },
          { name: '/timeout', value: 'Timeout a member', inline: false },
          { name: '/warn', value: 'Warn a member', inline: false },
          { name: '/jail', value: 'Jail a member', inline: false },
          { name: '/unjail', value: 'Unjail a member', inline: false }
        ),

      tickets: new EmbedBuilder()
        .setColor(botConfig.colors.accent)
        .setTitle(`${emojis.ticket} Ticket Commands`)
        .addFields(
          { name: '/ticket create', value: 'Create a new support ticket', inline: false },
          { name: '/ticket close', value: 'Close a ticket', inline: false },
          { name: '/ticket claim', value: 'Claim a ticket', inline: false }
        ),

      admin: new EmbedBuilder()
        .setColor(botConfig.colors.accent)
        .setTitle(`${emojis.settings} Admin Commands`)
        .addFields(
          { name: '/setup', value: 'Configure bot settings', inline: false },
          { name: '/announcement', value: 'Send server announcements', inline: false }
        ),

      utility: new EmbedBuilder()
        .setColor(botConfig.colors.accent)
        .setTitle(`${emojis.info} Utility Commands`)
        .addFields(
          { name: '/ping', value: 'Check bot latency', inline: false },
          { name: '/help', value: 'Show this help message', inline: false }
        ),

      all: new EmbedBuilder()
        .setColor(botConfig.colors.accent)
        .setTitle(`${emojis.info} POWER BOT - Help`)
        .setDescription('A comprehensive Discord bot with moderation, tickets, and more!')
        .addFields(
          { name: '🛡️ Moderation', value: '/ban, /unban, /kick, /timeout, /warn, /jail, /unjail', inline: false },
          { name: '🎫 Tickets', value: '/ticket create, /ticket close, /ticket claim', inline: false },
          { name: '⚙️ Admin', value: '/setup, /announcement', inline: false },
          { name: '🔧 Utility', value: '/ping, /help', inline: false }
        )
        .setFooter({ text: 'Use /help <category> for more info', iconURL: interaction.guild.iconURL() })
        .setTimestamp(),
    };

    const embed = category ? helpEmbeds[category] : helpEmbeds.all;

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
