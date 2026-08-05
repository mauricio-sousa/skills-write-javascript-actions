import getJoke from "./joke.js";
import * as core from "@actions/core";

async function run() {
  const name = core.getInput("name") || "there";
  const joke = await getJoke();

  console.log(`Hello ${name}!`);
  console.log(joke);
  core.setOutput("joke", joke);
}

run();