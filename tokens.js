const TOKEN_PLACEHOLDER = 'YOUR_DISCORD_BOT_TOKEN_HERE';
const CLIENT_ID_PLACEHOLDER = 'YOUR_CLIENT_ID_HERE';

export const config = {
  token: process.env.DISCORD_TOKEN || process.env.DISCORD_BOT_TOKEN || TOKEN_PLACEHOLDER,
  clientId: process.env.CLIENT_ID || process.env.DISCORD_CLIENT_ID || CLIENT_ID_PLACEHOLDER,
  guildId: process.env.GUILD_ID || process.env.DISCORD_GUILD_ID || '',
  port: process.env.PORT || '3000',
};

export const configState = {
  hasGuildId: Boolean(config.guildId && config.guildId.trim()),
};

export function getMissingRequiredConfig() {
  const missing = [];

  if (!config.token || config.token === TOKEN_PLACEHOLDER) {
    missing.push('DISCORD_BOT_TOKEN');
  }

  if (!config.clientId || config.clientId === CLIENT_ID_PLACEHOLDER) {
    missing.push('CLIENT_ID');
  }

  return missing;
}
