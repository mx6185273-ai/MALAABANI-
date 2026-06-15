import { ChannelType } from 'discord.js';

export class VoiceManager {
  constructor(client) {
    this.client = client;
    this.temporaryChannels = new Map();
  }

  async createTemporaryVoiceChannel(member, triggerChannel) {
    try {
      const guild = member.guild;
      const userName = member.user.username;
      const channelName = `${userName}'s Channel`;

      // Create channel in same category
      const channel = await guild.channels.create({
        name: channelName,
        type: ChannelType.GuildVoice,
        parent: triggerChannel.parent,
        permissionOverwrites: [
          {
            id: guild.id,
            allow: ['Connect', 'Speak', 'ViewChannel'],
          },
          {
            id: member.id,
            allow: ['Connect', 'Speak', 'ViewChannel', 'ManageChannel'],
          },
        ],
      });

      // Move member to new channel
      await member.voice.setChannel(channel);

      // Store temporary channel info
      this.temporaryChannels.set(channel.id, {
        ownerId: member.id,
        createdAt: Date.now(),
      });

      console.log(`✓ Created temporary voice channel: ${channelName}`);
      return channel;
    } catch (error) {
      console.error(`✗ Error creating temporary voice channel:`, error.message);
      return null;
    }
  }

  async handleVoiceStateUpdate(oldState, newState) {
    try {
      // Check if user left a temporary channel
      if (oldState.channel) {
        const channelInfo = this.temporaryChannels.get(oldState.channel.id);

        if (channelInfo && oldState.member.id === channelInfo.ownerId) {
          // Check if channel is empty
          if (oldState.channel.members.size === 0) {
            // Delete the channel
            await oldState.channel.delete();
            this.temporaryChannels.delete(oldState.channel.id);
            console.log(`✓ Deleted empty temporary channel`);
          }
        }
      }

      // Check if JTC is configured
      if (newState.channel) {
        // Check if user joined a JTC channel (configured in guild settings)
        // This would require checking database for JTC channel ID
      }
    } catch (error) {
      console.error(`✗ Error handling voice state update:`, error.message);
    }
  }

  async lockVoiceChannel(channel) {
    try {
      await channel.permissionOverwrites.edit(channel.guild.id, {
        Connect: false,
      });
      return true;
    } catch (error) {
      console.error(`✗ Error locking voice channel:`, error.message);
      return false;
    }
  }

  async unlockVoiceChannel(channel) {
    try {
      await channel.permissionOverwrites.edit(channel.guild.id, {
        Connect: true,
      });
      return true;
    } catch (error) {
      console.error(`✗ Error unlocking voice channel:`, error.message);
      return false;
    }
  }

  async renameVoiceChannel(channel, newName) {
    try {
      await channel.setName(newName);
      return true;
    } catch (error) {
      console.error(`✗ Error renaming voice channel:`, error.message);
      return false;
    }
  }

  async setChannelLimit(channel, limit) {
    try {
      await channel.setUserLimit(limit);
      return true;
    } catch (error) {
      console.error(`✗ Error setting channel limit:`, error.message);
      return false;
    }
  }
}

export default VoiceManager;
