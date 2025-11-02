require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const fs = require('fs');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const token = process.env.TOKEN;

// Lê XP do arquivo ou cria objeto vazio
let xp = {};
try {
    if (fs.existsSync('xp.json')) {
        xp = JSON.parse(fs.readFileSync('xp.json'));
    }
} catch (err) {
    console.error("Erro ao ler xp.json:", err);
}

// Função para salvar XP no arquivo
function saveXP() {
    fs.writeFileSync('xp.json', JSON.stringify(xp, null, 4));
}

client.on('ready', () => {
    console.log(`✅ BotCETA logado como ${client.user.tag}`);
});

client.on('messageCreate', (message) => {
    if (message.author.bot) return;

    const userId = message.author.id;
    if (!xp[userId]) xp[userId] = 0;

    const gained = Math.floor(Math.random() * 6) + 5;
    xp[userId] += gained;

    const level = Math.floor(xp[userId] / 100);
    if (xp[userId] % 100 < gained) {
        message.channel.send(`${message.author}, você subiu para o nível de BOYCETA ${level}! 🎉`);
    }

    saveXP(); // salva XP sempre que alguém envia mensagem
});

client.login(token);
