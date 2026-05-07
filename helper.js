const {Discord, Partials, Intents, Client} = require("discord.js");
const { Configuration, OpenAIApi } = require("openai");
require('dotenv').config();

const client = new Client({
    intents: [Intents.FLAGS.GUILDS, Intents.FLAGS.GUILD_MESSAGES, Intents.FLAGS.GUILD_MEMBERS],
    partials: [Partials.Channel, Partials.Message, Partials.GUILD_MEMBER, Partials.USER]
});

const token = process.env.DISCORD_BOT_TOKEN;

client.on('ready', async () => {
    console.log(`Client has been initiated! ${client.user.username}`);
});

client.login(token);

const openai = new OpenAIApi(new Configuration({
    apiKey: process.env.OPENAI_API_KEY
}));

async function getChatGPTResponse(prompt) {
    const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
            { role: "system", content: "You are a helpful assistant." },
            { role: "user", content: prompt },
        ],
    });
    return completion.data.choices[0].message.content;
}

module.exports = { client, getChatGPTResponse };