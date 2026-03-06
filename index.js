const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { DiceRoll } = require('rpg-dice-roller');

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

    const msg = message.body.toLowerCase().trim();

    if (!msg.startsWith("!r")) return;

    let command = msg.replace("!r", "").trim();

    try {

        // ventaja
        if (command.endsWith("adv")) {

            command = command.replace("adv", "").trim();

            const roll1 = new DiceRoll(command);
            const roll2 = new DiceRoll(command);

            const result1 = roll1.total;
            const result2 = roll2.total;

            const final = Math.max(result1, result2);

            message.reply(
`🎲 Ventaja
Tirada 1: ${roll1.output}
Tirada 2: ${roll2.output}

Resultado final: ${final}`
            );

            return;
        }
        //cosas graciosas
        if (command.startsWith("clocla")){
        message.reply(`cool`);
        return;
        }
        if (command.startsWith("hola")){
        message.reply(`Hola como estás?`);
        return;
        }
            

        // desventaja
        if (command.endsWith("dsv")) {

            command = command.replace("dsv", "").trim();

            const roll1 = new DiceRoll(command);
            const roll2 = new DiceRoll(command);

            const result1 = roll1.total;
            const result2 = roll2.total;

            const final = Math.min(result1, result2);

            message.reply(
`🎲 Desventaja
Tirada 1: ${roll1.output}
Tirada 2: ${roll2.output}

Resultado final: ${final}`
            );

            return;
        }

        // tirada normal
        const roll = new DiceRoll(command);

        message.reply(`🎲 ${roll.output}`);

    } catch (err) {

        message.reply(
`Formato inválido.

Ejemplos:
!r 1d20
!r 2d6+3
!r 1d20adv
!r 1d20dsv`
        );
    }

});

client.initialize();