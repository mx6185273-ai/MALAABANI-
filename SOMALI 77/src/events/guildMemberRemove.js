import { EmbedBuilder } from 'discord.js';
import { Guild } from '../database/models/Guild.js';
import emojis from '../../config/emojis.js';
import botConfig from '../../config/bot.js';

export default {
  name: 'guildMemberRemove',
  async execute(member, client) {
    try {
      // Get guild settings from database
      const guildData = await Guild.findOne({ guildId: member.guild.id });

      if (!guildData || !guildData.goodbyeChannel) return;

      const goodbyeChannel = member.guild.channels.cache.get(guildData.goodbyeChannel);
      if (!goodbyeChannel) return;

      // Create goodbye embed
      const goodbyeEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.error)
        .setTitle(`${emojis.goodbye} Goodbye!`)
        .setDescription(
          guildData.goodbyeMessage ||
          `${member.user.username} has left the server. We'll miss you! 👋`
        )
        .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 512 }))
        .addFields(
          { name: 'Member Count', value: `${member.guild.memberCount}`, inline: true }
        )
        .setFooter({ text: member.guild.name, iconURL: member.guild.iconURL() })
        .setTimestamp();

      await goodbyeChannel.send({ embeds: [goodbyeEmbed] });

      console.log(`✓ Goodbye message sent for ${member.user.tag}`);
    } catch (error) {
      console.error(`✗ Error in guildMemberRemove event:`, error.message);
    }
  },
};
