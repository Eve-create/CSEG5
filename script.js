function sendMessage() {
  const inputField = document.getElementById("userInput");
  const chatbox = document.getElementById("chatbox");
  const input = inputField.value.trim().toLowerCase();

  if (input === "") return; // ignore empty messages

  // Append user message
  chatbox.innerHTML += `
    <div class="message user">
      <div class="user-icon">🧑</div>
      <div class="user-message">
        <b>You:</b> ${input}
      </div>
    </div>`;

  let response = "";

  // Rule-based responses using if-else
  if (input.includes("hi")) {
    response = "Hi there! Welcome to Grow a Garden 🌿. How can I help you?";
  } 
  else if (input.includes("hello")) {
    response = "Hello there! Welcome to Grow a Garden 🌿. How can I help you?";
  } 
  else if (input.includes("grow a garden") || input.includes("game")) {
    // General info about the game
    response = "Grow a Garden is a relaxing Roblox farming game where you plant seeds, harvest fruits, buy upgrades, and use pets/events " +
               "to boost your garden.";
  } 
  else if (input.includes("earn") || input.includes("coins") || input.includes("sheckles")) {
    // Answers how to earn coins or sheckles in the game
    response = "You can earn coins (sheckles) by harvesting fruits/plants, selling them, doing events, trading, and completing quests.";
  } 
  else if (input.includes("plants") || input.includes("crops")) {
    // List of plants in the game
    response = `Here are some plants in Grow a Garden:<br>- Carrot<br>- Tomato<br>- Sunflower<br>- Watermelon<br>- Moon Melon<br>
      - Dragon Fruit<br>- Pineapple<br>Plant and harvest these for profit!`;
  } 
  else if (input.includes("fruits")) {
    // List of fruits in the game
    response = "Fruits are the harvested results of matured plants, such as Watermelon, Dragon Fruit, or Moon Melon. Some fruits mutate " +
               "into rarer variants!";
  } 
  else if (input.includes("pets") || input.includes("animals")) {
    // List of pets in the game
    response = `Pets in Grow a Garden help you by giving buffs or abilities.<br>Examples:<br>- Bunny (bonus carrot sales)<br>
      - Dog/Golden Lab (digs up seeds)<br>- Cat (boosts fruit size)<br>- Blood Hedgehog (prickly fruit bonus)<br>
      - Dragonfly (Golden mutation chance)`;
  } 
  else if (input.includes("events")) {
    // Info about events in the game
    response = `Events appear periodically! Examples:<br>- Summer Harvest event<br>- Zen event (donate mutated crops)<br>
        - Seasonal events with exclusive rewards 🌻`;
  } 
  else if (input.includes("best pet") || input.includes("top pets")) {
    // Provides best pets in the game
    response = "Top pets include Blood Hedgehog, Dragonfly, Disco Bee, Kitsune, and Golden Goose — they provide powerful boosts!";
  } 
  else if (input.includes("upgrade") || input.includes("tools")) {
    // Info about upgrading tools
    response = "Upgrade your watering can, shovel, and other tools in the shop to make planting and harvesting faster.";
  } 
  else if (input.includes("bye")) {
    // Goodbye message
    response = "Goodbye! Hope your garden grows beautifully.";
  } 
  else {
    // If input doesn't match any known patterns
    response = "Sorry, I don’t understand that yet. Try asking about plants, pets, events, or tools.";
  }
  // Append bot response with delay
  setTimeout(() => {
    chatbox.innerHTML += `
      <div class="message bot">
        <div class="bot-icon">🌿</div>
        <div class="bot-message">
          <b>Bot:</b> ${response}
        </div>
      </div>`;
    chatbox.scrollTop = chatbox.scrollHeight;
  }, 400);

  inputField.value = "";
}
// Listen for Enter key press to send message
document
  .getElementById("userInput")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sendMessage();
    }
  });
