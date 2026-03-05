const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot listo');
});

client.on('message_create', async (message) => {

    console.log("Mensaje recibido:", message.body);

    if (message.body === "!bot") {
        message.reply("hola");
    }

});

client.initialize();