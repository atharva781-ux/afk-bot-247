const express = require('express');
const mineflayer = require('mineflayer');

// 1. Keep-alive web server
const app = express();
app.get('/', (req, res) => res.send('Mindflayer is Online!'));
app.listen(process.env.PORT || 3000, () => console.log('Web server ready!'));

// 2. Minecraft Bot Setup
function startBot() {
  const bot = mineflayer.createBot({
    host: 'oneblock781.aternos.me',
    port: 15307,
    username: 'Mindflayer', // Bot Name
    version: '1.21.11'
  });

  bot.on('spawn', () => {
    console.log('Mindflayer cage me spawn ho gaya!');
    
    let directionIndex = 0;
    const directions = ['forward', 'left', 'back', 'right'];

    // Active Square Walking Loop inside 4x4 Cage (Har 1.2 sec)
    const walkInterval = setInterval(() => {
      if (!bot || !bot.entity) return;

      // Clear previous keys
      directions.forEach(dir => bot.setControlState(dir, false));

      // Walk in current direction & Jump
      const currentDir = directions[directionIndex];
      bot.setControlState(currentDir, true);
      bot.setControlState('jump', true);
      bot.swingArm('mainhand');

      // Stop jumping after 300ms
      setTimeout(() => {
        if (bot && bot.entity) bot.setControlState('jump', false);
      }, 300);

      // Turn around for next side of 4x4 box
      directionIndex = (directionIndex + 1) % directions.length;
      bot.look(bot.entity.yaw + Math.PI / 2, 0, true);

    }, 1200);

    // Backup Anti-AFK Jump & Rotate Loop (Har 30 sec)
    const afkInterval = setInterval(() => {
      if (bot && bot.entity) {
        bot.setControlState('jump', true);
        bot.look(bot.entity.yaw + Math.PI / 4, 0, true); // Head tilt/rotate
        setTimeout(() => {
          if (bot && bot.entity) bot.setControlState('jump', false);
        }, 500);
      }
    }, 30000);

    // Clear intervals when bot disconnects to prevent memory leaks
    bot.once('end', () => {
      clearInterval(walkInterval);
      clearInterval(afkInterval);
    });
  });

  bot.on('end', () => {
    console.log('Mindflayer disconnected. Reconnecting in 15s...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', err => console.log('Bot Error:', err));
}

startBot();
