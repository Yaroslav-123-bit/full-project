
import 'dotenv/config';

import { REST, Routes } from 'discord.js';

import { data as pingCommand } from './commands/ping.js';
import { data as pokerCommand } from './commands/poker.js';

const token = process.env.DISCORD_TOKEN?.trim();
const clientId = process.env.CLIENT_ID?.trim();
const guildId = process.env.GUILD_ID?.trim();

if (!token || !clientId || !guildId) {
  throw new Error(
    'Перевір DISCORD_TOKEN, CLIENT_ID та GUILD_ID у .env'
  );
}

const commands = [
  pingCommand.toJSON(),
  pokerCommand.toJSON()
];

const rest = new REST({ version: '10' }).setToken(token);

try {
  console.log('[NOIR POKER] Registering slash commands...');

  await rest.put(
    Routes.applicationGuildCommands(clientId, guildId),
    { body: commands }
  );

  console.log(
    `[NOIR POKER] Registered ${commands.length} command(s)!`
  );
} catch (error) {
  console.error('[NOIR POKER] Command registration failed:', error);
  process.exitCode = 1;
}
