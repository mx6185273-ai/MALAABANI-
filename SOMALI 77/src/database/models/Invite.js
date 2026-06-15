import mongoose from 'mongoose';

const inviteSchema = new mongoose.Schema({
  inviteCode: { type: String, required: true, unique: true },
  guildId: String,
  inviterId: String,
  inviterUsername: String,
  
  uses: { type: Number, default: 0 },
  maxUses: { type: Number, default: 0 },
  
  expiresAt: Date,
  
  fake: { type: Boolean, default: false },
  
  createdAt: { type: Date, default: Date.now },
  lastUsedAt: Date,
});

export const Invite = mongoose.model('Invite', inviteSchema);
