import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  guildId: { type: String, required: true },
  username: String,
  
  // Moderation
  warnings: { type: Number, default: 0 },
  muted: { type: Boolean, default: false },
  jailed: { type: Boolean, default: false },
  
  // Levels & XP
  level: { type: Number, default: 0 },
  xp: { type: Number, default: 0 },
  
  // Invites
  inviteCount: { type: Number, default: 0 },
  fakeInvites: { type: Number, default: 0 },
  
  // Stats
  messageCount: { type: Number, default: 0 },
  voiceMinutes: { type: Number, default: 0 },
  
  // Boosts
  boostCount: { type: Number, default: 0 },
  
  // Tickets
  ticketsCreated: { type: Number, default: 0 },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
}, { _id: true });

userSchema.index({ userId: 1, guildId: 1 }, { unique: true });

export const User = mongoose.model('User', userSchema);
