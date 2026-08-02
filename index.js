const express = require('express');
const mineflayer = require('mineflayer');

// 1. Web server for Render/UptimeRobot keep-alive
const app = express();
app.get('/', (req, res) => res.send('PowerStack 24/7 Bot Online!'));
app.listen(process.env.PORT || 3000, () => console.log('Keep-alive server ready!'));

// 2. Minecraft Bot Setup
function startBot() {
  const bot = mineflayer.createBot({
    host: 'pralaycraft.joinmc.world', // PowerStack Server IP
    port: 16961,                     // PowerStack Server Port
    username: 'AFK_Bot_247',
    version: '1.21.11'               // Exact Version 1.21.11
  });

  bot.on('spawn', () => {
    console.log('Bot successfully PowerStack server par join ho gaya!');
    
    // Anti-AFK Movement System (Continuous walk & turn)
    setInterval(() => {
      bot.setControlState('forward', true);
      bot.setControlState('jump', true);

      setTimeout(() => bot.setControlState('jump', false), 500);
      
      setTimeout(() => {
        bot.setControlState('forward', false);
        bot.look(bot.entity.yaw + 0.6, bot.entity.pitch);
      }, 2000);
    }, 8000); // Har 8 sec me move karega
  });

  // Disconnect protection & Auto-reconnect
  bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting in 15 seconds...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', err => console.log('Bot Error:', err));
}

startBot();
