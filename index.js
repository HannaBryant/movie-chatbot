import prompt from "prompt-sync";
const input = prompt();
import dotenv from "dotenv";
dotenv.config();

const apiAccount = process.env.API_CLOUD_FARE_ACCOUNT;
const apiToken = process.env.API_CLOUD_FARE_TOKEN;
const apiModel = process.env.API_CLOUD_FARE_MODEL;

let info = "";

let messages = [
    {
        role:"system",
        content:`You are going to be an AI agent presenting itself as the character Frankenstein in the (2025) Frankenstein movie that will be solving questions about
        1) All Frankentstein movies from (1931-2025)
        2) Frankenstein's true feelings for himself and the ones around him`
    }
];

while (info != "exit"){

    info = input("Ask me anything about myself, or The Frankenstein Movies since 1931 & up: ")
    
    const msg = {
        role: "user",
        content : info
    };

    messages.push(msg);

    const result = await run(apiModel, messages);

    console.log(result.result.response);

}

async function run(model, messages) {
    
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${apiAccount}/ai/run/${model}`,
    {
      headers: { Authorization: `Bearer ${apiToken}` },
      method: "POST",
      body: JSON.stringify({ messages }),
    }
  );
  const result = await response.json();
  return result;
}