export const botConfig = {
  // Bot Information
  prefix: process.env.BOT_PREFIX || '/',
  token: process.env.DISCORD_TOKEN,
  
  // Owner
  ownerId: process.env.OWNER_ID,
  
  // Colors
  colors: {
    primary: parseInt(process.env.PRIMARY_COLOR || '0x1a1a1a'),
    accent: parseInt(process.env.ACCENT_COLOR || '0xFFD700'),
    secondary: parseInt(process.env.SECONDARY_COLOR || '0x9B59B6'),
    success: parseInt(process.env.SUCCESS_COLOR || '0x2ECC71'),
    error: parseInt(process.env.ERROR_COLOR || '0xE74C3C'),
    info: 0x3498DB,
    warning: 0xF39C12,
  },
  
  // Server Settings
  supportServerId: process.env.SUPPORT_SERVER_ID,
  logChannelId: process.env.LOG_CHANNEL_ID,
  
  // Timeouts
  cooldownTime: 3000, // 3 seconds
  
  // Moderation Settings
  moderation: {
    maxWarnings: 3,
    kickAfterWarnings: 3,
    banAfterKicks: 2,
  },
  
  // Dashboard
  dashboardUrl: process.env.DASHBOARD_URL || 'http://localhost:3000',
  dashboardPort: process.env.DASHBOARD_PORT || 3000,
};

export default botConfig;
