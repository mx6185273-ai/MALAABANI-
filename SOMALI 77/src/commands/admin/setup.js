import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { Guild } from '../../database/models/Guild.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';

export default {
  data: new SlashCommandBuilder()
    .setName('setup')
    .setDescription('Configure bot settings for your server')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addSubcommand(sub =>
      sub
        .setName('welcome')
        .setDescription('Set up welcome channel')
        .addChannelOption(option =>
          option
            .setName('channel')
            .setDescription('Welcome channel')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('message')
            .setDescription('Welcome message')
            .setRequired(false)
        )
    )
    .addSubcommand(sub =>
      sub
        .setName('logs')
        .setDescription('Set up logging channel')
        .addChannelOption(option =>
          option
            .setName('channel')
            .setDescription('Log channel')
            .setRequired(true)
        )
    )
    .addSubcommand(sub =>
      sub
        .setName('tickets')
        .setDescription('Set up ticket channel')
        .addChannelOption(option =>
          option
            .setName('channel')
            .setDescription('Ticket channel')
            .setRequired(true)
        )
    )
    .addSubcommand(sub =>
      sub
        .setName('jail')
        .setDescription('Set up jail role')
        .addRoleOption(option =>
          option
            .setName('role')
            .setDescription('Jail role')
            .setRequired(true)
        )
    ),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();

    try {
      let guildData = await Guild.findOne({ guildId: interaction.guild.id });

      if (!guildData) {
        guildData = await Guild.create({
          guildId: interaction.guild.id,
          guildName: interaction.guild.name,
        });
      }

      switch (subcommand) {
        case 'welcome': {
          const channel = interaction.options.getChannel('channel');
          const message = interaction.options.getString('message');

          guildData.welcomeChannel = channel.id;
          if (message) guildData.welcomeMessage = message;
          await guildData.save();

          return interaction.reply({
            embeds: [{
              color: botConfig.colors.success,
              description: `${emojis.success} Welcome channel set to ${channel}`,
            }],
            ephemeral: true,
          });
        }

        case 'logs': {
          const channel = interaction.options.getChannel('channel');
          guildData.logChannel = channel.id;
          await guildData.save();

          return interaction.reply({
            embeds: [{
              color: botConfig.colors.success,
              description: `${emojis.success} Log channel set to ${channel}`,
            }],
            ephemeral: true,
          });
        }

        case 'tickets': {
          const channel = interaction.options.getChannel('channel');
          guildData.ticketChannel = channel.id;
          await guildData.save();

          return interaction.reply({
            embeds: [{
              color: botConfig.colors.success,
              description: `${emojis.success} Ticket channel set to ${channel}`,
            }],
            ephemeral: true,
          });
        }

        case 'jail': {
          const role = interaction.options.getRole('role');
          guildData.jailRole = role.id;
          await guildData.save();

          return interaction.reply({
            embeds: [{
              color: botConfig.colors.success,
              description: `${emojis.success} Jail role set to ${role}`,
            }],
            ephemeral: true,
          });
        }
      }
    } catch (error) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Failed to setup: ${error.message}`,
        }],
        ephemeral: true,
      });
    }
  },
};
