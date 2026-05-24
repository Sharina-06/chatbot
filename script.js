function sendMessage() {

  let input = document.getElementById("userInput");
  let message = input.value.toLowerCase();

  let chatbox = document.getElementById("chatbox");

  // User message
  chatbox.innerHTML += `<div class="user">${message}</div>`;

  let reply = "";

  // Bot replies
  if(message.includes("hello")){
    reply = "Hi!";
  }
  else if(message.includes("how are you")){
    reply = "I am fine.";
  }
  else if(message.includes("name")){
    reply = "I am a simple chatbot.";
  }
  else if(message.includes("bye")){
    reply = "Goodbye!";
  }
  else{
    reply = "Sorry, I don't understand.";
  }

  // Bot message
  chatbox.innerHTML += `<div class="bot">${reply}</div>`;

  input.value = "";

  // Auto scroll
  chatbox.scrollTop = chatbox.scrollHeight;
}