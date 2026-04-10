const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// 🔥 YOUR EMOJI DATABASE
const emojis = require('./emojis.json');

client.on('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async message => {
  if (message.author.bot) return;
  if (!message.content.includes("[")) return;

  let content = message.content;

  content = content.replace(/\[(.*?)\]/g, (match, key) => {
    return emojis[key] || `❓[${key}]`;
  });

  if (content !== message.content) {
    await message.delete().catch(() => {});
    message.channel.send(content);
  }
});

client.login(process.env.TOKEN);