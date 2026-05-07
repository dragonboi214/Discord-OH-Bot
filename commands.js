import "yea.js";
import "helper.js";

const { client, getChatGPTResponse } = require("./helper");

client.on('ready', async () => {
    console.log(`Client has been initiated! ${client.user.username}`);
});

client.on('messageCreate', async (message) => {
    if (message.content.toLowerCase() === "report") {
        try {
            const response = await getChatGPTResponse("Write a report to this action, detailing its outcome.");
            message.reply(response).catch(err => console.error(err));
        } catch (error) {
            console.error(error);
            message.reply("Sorry, I couldn't get a response from ChatGPT.").catch(err => console.error(err));
        }
    } else if (message.content.toLowerCase() === "report") {
        message.reply("Reporting...").catch(err => console.error(err));
    }
});