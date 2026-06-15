import mongoose from 'mongoose';

const guildSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  guildName: String,
  prefix: { type: String, default: '/' },
  
  // Welcome System
  welcomeChannel: String,
  welcomeMessage: String,
  welcomeImage: String,
  autoRole: [String],
  
  // Goodbye System
  goodbyeChannel: String,
  goodbyeMessage: String,
  
  // Logging
  logChannel: String,
  
  // Moderation
  modLogChannel: String,
  muteRole: String,
  jailRole: String,
  
  // Tickets
  ticketChannel: String,
  ticketCategory: String,
  
  // Voice (JTC)
  jtcChannel: String,
  jtcCategory: String,
  
  // Announcements
  announcementChannel: String,
  
  // Settings
  language: { type: String, default: 'en' },
  timezone: { type: String, default: 'UTC' },
  
  // Verification
  verificationChannel: String,
  verifiedRole: String,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Guild = mongoose.model('Guild', guildSchema);
