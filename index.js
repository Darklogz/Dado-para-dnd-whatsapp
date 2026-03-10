const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
    console.log("QR generado. Escanéalo:");
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log("Bot listo");
});

client.on('authenticated', () => {
    console.log("Autenticado correctamente");
});

client.on('auth_failure', msg => {
    console.error("Fallo de autenticación:", msg);
});

client.on('disconnected', reason => {
    console.log("Bot desconectado:", reason);
});

function rollDice(count, sides) {
    let results = [];
    for (let i = 0; i < count; i++) {
        results.push(Math.floor(Math.random() * sides) + 1);
    }
    return results;
}

client.on('message_create', async (message) => {

    /*console.log("----- MENSAJE DETECTADO -----");
    console.log("Chat:", message.from);
    console.log("Autor:", message.author);
    console.log("Contenido:", message.body);
    console.log("-----------------------------");*/

    const msg = message.body.toLowerCase().trim();

    // COMANDO DADOS
    if (msg.startsWith('!r')) {

        console.log("Comando de dados detectado");

        let input = msg.replace('!r', '').trim();

        let adv = input.includes('adv');
        let dis = input.includes('dsv');

        input = input.replace('adv','').replace('dsv','');

        const match = input.match(/(\d+)d(\d+)/);

        if (!match) {
            message.reply("Formato inválido. Ejemplo: !r 1d20");
            return;
        }

        let count = parseInt(match[1]);
        let sides = parseInt(match[2]);

        if (adv || dis) {
            count = 2;
        }

        const rolls = rollDice(count, sides);

        let result;

        if (adv) {
            result = Math.max(...rolls);
        } else if (dis) {
            result = Math.min(...rolls);
        } else {
            result = rolls.reduce((a,b)=>a+b,0);
        }

        await message.reply(
            `🎲 Tiradas: ${rolls.join(', ')}\nResultado: ${result}`
        );
    }

    // COMANDO STICKER
    if (msg === '!f') {

        console.log("Comando de sticker detectado");

        let targetMessage = message;

        if (message.hasQuotedMsg) {
            targetMessage = await message.getQuotedMessage();
        }

        if (!targetMessage.hasMedia) {
            message.reply("Responde a una imagen con !f");
            return;
        }

        const media = await targetMessage.downloadMedia();

        const chat = await message.getChat();

        await chat.sendMessage(media, {
            sendMediaAsSticker: true,
            stickerAuthor: "Rolando",
            stickerName: "Stickers bonitos"
        });
    }

});

client.initialize();