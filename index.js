const express = require('express');
const mineflayer = require('mineflayer');

// 1. Keep-alive web server
const app = express();
app.get('/', (req, res) => res.send('PowerStack AFK Bot Online!'));
app.listen(process.env.PORT || 3000, () => console.log('Web server ready!'));

// 2. Minecraft Bot Setup
function startBot() {
  const bot = mineflayer.createBot({
    host: 'pralaycraft.joinmc.world',
    port: 16961,
    username: 'AFK_Bot_247',
    version: '1.21.11'
  });

  bot.on('spawn', () => {
    console.log('Bot is online! Starting movement loop...');
    
    // Safety delay of 2 seconds after spawn
    setTimeout(() => {
      // Loop running every 4 seconds
      setInterval(() => {
        // Head turn randomly
        const yaw = Math.random() * Math.PI * 2;
        const pitch = (Math.random() - 0.5) * Math.PI;
        bot.look(yaw, pitch, true);

        // Jump & Swing Arm (Guaranteed Anti-AFK Packet)
        bot.swingArm('mainhand');
        bot.setControlState('jump', true);
        bot.setControlState('forward', true);

        // Stop jump and walk after 1 second
        setTimeout(() => {
          bot.setControlState('jump', false);
          bot.setControlState('forward', false);
        }, 1000);

      }, 4000);
    }, 2000);
  });

  bot.on('end', () => {
    console.log('Bot disconnected. Retrying in 15s...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', err => console.log('Bot Error:', err));
}

startBot();
