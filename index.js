const express = require('express');
const mineflayer = require('mineflayer');

// 1. Keep-alive web server
const app = express();
app.get('/', (req, res) => res.send('Mindflayer is Online!'));
app.listen(process.env.PORT || 3000, () => console.log('Web server ready!'));

// 2. Minecraft Bot Setup
function startBot() {
  const bot = mineflayer.createBot({
    host: 'pralaycraft.joinmc.world',
    port: 16961,
    username: 'Mindflayer', // Updated Bot Name!
    version: '1.21.11'
  });

  bot.on('spawn', () => {
    console.log('Mindflayer cage me spawn ho gaya!');
    
    let directionIndex = 0;
    const directions = ['forward', 'left', 'back', 'right'];

    // Active Square Walking Loop inside 4x4 Cage
    setInterval(() => {
      // Clear previous keys
      directions.forEach(dir => bot.setControlState(dir, false));

      // Walk in current direction & Jump
      const currentDir = directions[directionIndex];
      bot.setControlState(currentDir, true);
      bot.setControlState('jump', true);
      bot.swingArm('mainhand');

      // Stop jumping after 300ms
      setTimeout(() => {
        bot.setControlState('jump', false);
      }, 300);

      // Turn around for next side of 4x4 box
      directionIndex = (directionIndex + 1) % directions.length;
      bot.look(bot.entity.yaw + Math.PI / 2, 0, true);

    }, 1200); // Har 1.2 sec me direction change karke cage me walk karega
  });

  bot.on('end', () => {
    console.log('Mindflayer disconnected. Reconnecting in 15s...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', err => console.log('Bot Error:', err));
}

startBot();
