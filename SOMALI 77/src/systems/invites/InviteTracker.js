import { Invite as InviteModel } from '../database/models/Invite.js';

export class InviteTracker {
  constructor(client) {
    this.client = client;
    this.invites = new Map();
  }

  async loadInvites(guild) {
    try {
      const invites = await guild.invites.fetch();
      this.invites.set(guild.id, new Map(
        invites.map(i => [i.code, { uses: i.uses, inviterId: i.inviterId }])
      ));

      // Sync with database
      for (const invite of invites.values()) {
        await InviteModel.updateOne(
          { inviteCode: invite.code },
          {
            inviteCode: invite.code,
            guildId: guild.id,
            inviterId: invite.inviterId,
            uses: invite.uses,
            maxUses: invite.maxUses,
            expiresAt: invite.expiresAt,
          },
          { upsert: true }
        );
      }

      console.log(`✓ Loaded ${invites.size} invites for ${guild.name}`);
    } catch (error) {
      console.error(`✗ Error loading invites for ${guild.name}:`, error.message);
    }
  }

  async trackInviteUse(guild, user) {
    try {
      const newInvites = await guild.invites.fetch();
      const oldInvites = this.invites.get(guild.id) || new Map();

      let usedInvite = null;

      for (const invite of newInvites.values()) {
        const oldInvite = oldInvites.get(invite.code);

        if (!oldInvite) {
          // New invite created
          await InviteModel.create({
            inviteCode: invite.code,
            guildId: guild.id,
            inviterId: invite.inviterId,
            uses: invite.uses,
          });
          usedInvite = invite;
          break;
        } else if (oldInvite.uses < invite.uses) {
          // Invite used
          usedInvite = invite;
          break;
        }
      }

      // Update invites map
      this.invites.set(guild.id, new Map(
        newInvites.map(i => [i.code, { uses: i.uses, inviterId: i.inviterId }])
      ));

      return usedInvite;
    } catch (error) {
      console.error(`✗ Error tracking invite:`, error.message);
      return null;
    }
  }

  async getInviteStats(guildId, userId) {
    try {
      const invites = await InviteModel.find({
        guildId,
        inviterId: userId,
      });

      const totalInvites = invites.reduce((sum, inv) => sum + inv.uses, 0);
      const fakeInvites = invites.filter(inv => inv.fake).length;

      return { totalInvites, fakeInvites, invitesCount: invites.length };
    } catch (error) {
      console.error(`✗ Error getting invite stats:`, error.message);
      return { totalInvites: 0, fakeInvites: 0, invitesCount: 0 };
    }
  }

  async getTopInviters(guildId, limit = 10) {
    try {
      const invites = await InviteModel.find({ guildId });
      
      const stats = {};
      for (const invite of invites) {
        if (!stats[invite.inviterId]) {
          stats[invite.inviterId] = 0;
        }
        stats[invite.inviterId] += invite.uses;
      }

      return Object.entries(stats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([userId, count]) => ({ userId, count }));
    } catch (error) {
      console.error(`✗ Error getting top inviters:`, error.message);
      return [];
    }
  }
}

export default InviteTracker;
