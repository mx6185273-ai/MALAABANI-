import { EmbedBuilder } from 'discord.js';
import { Guild } from '../database/models/Guild.js';
import emojis from '../../config/emojis.js';
import botConfig from '../../config/bot.js';

export default {
  name: 'guildMemberAdd',
  async execute(member, client) {
    try {
      // Get guild settings from database
      const guildData = await Guild.findOne({ guildId: member.guild.id });

      if (!guildData || !guildData.welcomeChannel) return;

      const welcomeChannel = member.guild.channels.cache.get(guildData.welcomeChannel);
      if (!welcomeChannel) return;

      // Create welcome embed
      const welcomeEmbed = new EmbedBuilder()
        .setColor(botConfig.colors.accent)
        .setTitle(`${emojis.welcome} Welcome to ${member.guild.name}!`)
        .setDescription(
          guildData.welcomeMessage ||
          `Welcome **${member.user.username}** to our server!\nWe're glad to have you here! 🎉`
        )
        .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 512 }))
        .addFields(
          { name: 'Member Count', value: `${member.guild.memberCount}`, inline: true },
          { name: 'Welcome Role', value: `<@&${guildData.autoRole[0] || 'N/A'}>`, inline: true }
        )
        .setFooter({ text: member.guild.name, iconURL: member.guild.iconURL() })
        .setTimestamp();

      await welcomeChannel.send({ embeds: [welcomeEmbed] });

      // Assign auto roles
      if (guildData.autoRole && guildData.autoRole.length > 0) {
        for (const roleId of guildData.autoRole) {
          const role = member.guild.roles.cache.get(roleId);
          if (role) {
            await member.roles.add(role);
          }
        }
      }

      console.log(`✓ Welcome message sent for ${member.user.tag}`);
    } catch (error) {
      console.error(`✗ Error in guildMemberAdd event:`, error.message);
    }
  },
};
