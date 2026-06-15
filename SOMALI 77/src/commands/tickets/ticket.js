import { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType } from 'discord.js';
import { Ticket } from '../../database/models/Ticket.js';
import { Guild } from '../../database/models/Guild.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';
import { v4 as uuidv4 } from 'uuid';

export default {
  data: new SlashCommandBuilder()
    .setName('ticket')
    .setDescription('Manage tickets')
    .addSubcommand(sub =>
      sub
        .setName('create')
        .setDescription('Create a ticket')
        .addStringOption(option =>
          option
            .setName('category')
            .setDescription('Ticket category')
            .setRequired(true)
            .addChoices(
              { name: 'Support', value: 'support' },
              { name: 'Bug Report', value: 'bug' },
              { name: 'Feature Request', value: 'feature' },
              { name: 'Billing', value: 'billing' },
              { name: 'Other', value: 'other' }
            )
        )
        .addStringOption(option =>
          option
            .setName('description')
            .setDescription('Ticket description')
            .setRequired(true)
        )
    )
    .addSubcommand(sub =>
      sub
        .setName('close')
        .setDescription('Close a ticket')
    )
    .addSubcommand(sub =>
      sub
        .setName('claim')
        .setDescription('Claim a ticket')
    ),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();

    try {
      switch (subcommand) {
        case 'create': {
          const category = interaction.options.getString('category');
          const description = interaction.options.getString('description');

          // Get guild settings
          const guildData = await Guild.findOne({ guildId: interaction.guild.id });

          if (!guildData || !guildData.ticketCategory) {
            return interaction.reply({
              embeds: [{
                color: botConfig.colors.error,
                description: `${emojis.error} Ticket system not configured. Please set up in dashboard.`,
              }],
              ephemeral: true,
            });
          }

          // Create ticket channel
          const ticketId = uuidv4().slice(0, 8);
          const channelName = `ticket-${ticketId}`;

          const ticketChannel = await interaction.guild.channels.create({
            name: channelName,
            type: ChannelType.GuildText,
            parent: guildData.ticketCategory,
            permissionOverwrites: [
              {
                id: interaction.guild.id,
                deny: ['ViewChannel'],
              },
              {
                id: interaction.user.id,
                allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'],
              },
            ],
          });

          // Save ticket to database
          await Ticket.create({
            ticketId,
            guildId: interaction.guild.id,
            channelId: ticketChannel.id,
            creatorId: interaction.user.id,
            creatorUsername: interaction.user.username,
            category,
            description,
            status: 'open',
          });

          // Send ticket message
          const ticketEmbed = new EmbedBuilder()
            .setColor(botConfig.colors.accent)
            .setTitle(`${emojis.ticket} Ticket #${ticketId}`)
            .addFields(
              { name: 'Category', value: category, inline: true },
              { name: 'Status', value: 'Open', inline: true },
              { name: 'Description', value: description, inline: false }
            )
            .setFooter({ text: 'Support team will be with you shortly', iconURL: interaction.guild.iconURL() })
            .setTimestamp();

          const buttons = new ActionRowBuilder()
            .addComponents(
              new ButtonBuilder()
                .setCustomId('ticket-close')
                .setLabel('Close Ticket')
                .setStyle(ButtonStyle.Danger)
            );

          await ticketChannel.send({ embeds: [ticketEmbed], components: [buttons] });

          return interaction.reply({
            embeds: [{
              color: botConfig.colors.success,
              description: `${emojis.success} Ticket created: ${ticketChannel}`,
            }],
            ephemeral: true,
          });
        }

        case 'close': {
          // Check if in ticket channel
          const ticket = await Ticket.findOne({ channelId: interaction.channel.id });

          if (!ticket) {
            return interaction.reply({
              embeds: [{
                color: botConfig.colors.error,
                description: `${emojis.error} This is not a ticket channel.`,
              }],
              ephemeral: true,
            });
          }

          // Update ticket status
          ticket.status = 'closed';
          ticket.closedAt = new Date();
          await ticket.save();

          // Send closing message
          const closeEmbed = new EmbedBuilder()
            .setColor(botConfig.colors.error)
            .setDescription(`${emojis.ticket} This ticket has been closed by ${interaction.user}.`);

          await interaction.reply({ embeds: [closeEmbed] });

          // Archive and delete channel after 5 seconds
          setTimeout(() => {
            interaction.channel.delete();
          }, 5000);

          break;
        }

        case 'claim': {
          const ticket = await Ticket.findOne({ channelId: interaction.channel.id });

          if (!ticket) {
            return interaction.reply({
              embeds: [{
                color: botConfig.colors.error,
                description: `${emojis.error} This is not a ticket channel.`,
              }],
              ephemeral: true,
            });
          }

          ticket.assignedTo = interaction.user.id;
          await ticket.save();

          const claimEmbed = new EmbedBuilder()
            .setColor(botConfig.colors.success)
            .setDescription(`${emojis.success} This ticket has been claimed by ${interaction.user}.`);

          await interaction.reply({ embeds: [claimEmbed] });

          break;
        }
      }
    } catch (error) {
      return interaction.reply({
        embeds: [{
          color: botConfig.colors.error,
          description: `${emojis.error} Failed to manage ticket: ${error.message}`,
        }],
        ephemeral: true,
      });
    }
  },
};
