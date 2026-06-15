import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import botConfig from '../../../config/bot.js';
import emojis from '../../../config/emojis.js';

export default {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('Get detailed server information'),

  async execute(interaction) {
    const guild = interaction.guild;

    // Get various stats
    const memberCount = guild.memberCount;
    const botCount = (await guild.members.fetch()).filter(m => m.user.bot).size;
    const channelCount = guild.channels.cache.size;
    const roleCount = guild.roles.cache.size;
    const emojiCount = guild.emojis.cache.size;

    // Get verification level
    const verificationLevels = {
      0: 'None',
      1: 'Low',
      2: 'Medium',
      3: 'High',
      4: 'Very High',
    };

    // Get owner
    const owner = await guild.fetchOwner();

    const serverEmbed = new EmbedBuilder()
      .setColor(botConfig.colors.accent)
      .setTitle(`${emojis.shield} ${guild.name} - Server Information`)
      .setThumbnail(guild.iconURL({ dynamic: true, size: 512 }))
      .addFields(
        { name: '📊 Members', value: `${memberCount} total\n${botCount} bots`, inline: true },
        { name: '📁 Channels', value: `${channelCount} channels\n${roleCount} roles`, inline: true },
        { name: '👤 Owner', value: `${owner.user.username}\n${owner.id}`, inline: true },
        { name: '📅 Created', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:R>`, inline: true },
        { name: '🔒 Verification Level', value: verificationLevels[guild.verificationLevel], inline: true },
        { name: '😊 Emojis', value: `${emojiCount}`, inline: true },
        { name: '🚀 Boost Level', value: `${guild.premiumTier || 'None'}`, inline: true },
        { name: '📈 Boosts', value: `${guild.premiumSubscriptionCount || 0}`, inline: true },
        { name: '🆔 Server ID', value: guild.id, inline: false }
      )
      .setFooter({ text: `${guild.name}`, iconURL: guild.iconURL() })
      .setTimestamp();

    await interaction.reply({ embeds: [serverEmbed] });
  },
};
