const express = require('express');
const mineflayer = require('mineflayer');

// 1. Web server for Render/UptimeRobot keep-alive
const app = express();
app.get('/', (req, res) => res.send('24/7 AFK Bot is Active!'));
app.listen(process.env.PORT || 3000, () => console.log('Keep-alive server ready!'));

// 2. Minecraft Bot Configuration
function startBot() {
  const bot = mineflayer.createBot({
    host: 'pralaycraft.joinmc.world', // Updated Server Domain
    port: 16961,                     // Server Port
    username: 'AFK_Bot_247',
    version: '1.21.11'
  });

  bot.on('spawn', () => {
    console.log('Bot successfully joined the server!');
    
    // Continuous Movement Loop (Walks forward, jumps, turns around)
    setInterval(() => {
      // Walk forward & Jump
      bot.setControlState('forward', true);
      bot.setControlState('jump', true);

      setTimeout(() => {
        bot.setControlState('jump', false);
      }, 500);

      setTimeout(() => {
        bot.setControlState('forward', false);
        // Look in a slightly different direction
        bot.look(bot.entity.yaw + 0.5, bot.entity.pitch);
      }, 2000);

    }, 8000); // Har 8 seconds me move karega
  });

  // Auto-reconnect logic if disconnected
  bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting in 15 seconds...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', err => console.log('Bot Error:', err));
}

startBot();
