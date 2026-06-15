import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  ticketId: { type: String, required: true, unique: true },
  guildId: String,
  channelId: String,
  creatorId: String,
  creatorUsername: String,
  
  category: String, // support, bug, feature, billing, other
  status: { type: String, enum: ['open', 'closed', 'on-hold'], default: 'open' },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  
  title: String,
  description: String,
  
  // Support
  assignedTo: String, // staff member ID
  
  // Messages
  messageCount: { type: Number, default: 0 },
  
  // Transcript
  transcriptUrl: String,
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  closedAt: Date,
  
  // Additional
  tags: [String],
});

export const Ticket = mongoose.model('Ticket', ticketSchema);
