
import {
  Client,
  Events,
  GatewayIntentBits,
  MessageFlags
} from 'discord.js';

import { config } from './config.js';

import {
  data as pingCommand,
  execute as executePing
} from './commands/ping.js';

import {
  data as pokerCommand,
  execute as executePoker,
  handlePokerComponent
} from './commands/poker.js';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds
  ]
});

// Реєстр команд
const commands = new Map([
  [pingCommand.name, executePing],
  [pokerCommand.name, executePoker]
]);

// Підключення бота
client.once(Events.ClientReady, (readyClient) => {
  console.log('================================');
  console.log('[NOIR POKER] Starting bot...');
  console.log(
    `[NOIR POKER] Connected as ${readyClient.user.tag}`
  );
  console.log('[NOIR POKER] Bot is ready!');
  console.log('================================');
});

// Обробник усіх взаємодій
client.on(Events.InteractionCreate, async (interaction) => {
  try {
    // Slash Commands
    if (interaction.isChatInputCommand()) {
      const execute = commands.get(interaction.commandName);

      if (execute) {
        await execute(interaction);
      }

      return;
    }

    // Кнопки та Select Menus
    if (
      interaction.isButton() ||
      interaction.isStringSelectMenu()
    ) {
      await handlePokerComponent(interaction, client);
    }
  } catch (error) {
    console.error('[NOIR POKER] Interaction error:', error);

    if (!interaction.isRepliable()) return;

    const response = {
      content: 'Виникла помилка. Спробуй повторити дію.',
      flags: MessageFlags.Ephemeral
    };

    try {
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(response);
      } else {
        await interaction.reply(response);
      }
    } catch (replyError) {
      console.error(
        '[NOIR POKER] Failed to send error response:',
        replyError
      );
    }
  }
});

// Помилки Discord
client.on('error', (error) => {
  console.error('[NOIR POKER] Discord error:', error);
});

// Авторизація
try {
  await client.login(config.token);
} catch (error) {
  console.error('[NOIR POKER] Login failed:', error);
  process.exitCode = 1;
}
