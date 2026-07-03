const micBtn = document.getElementById("mic-btn");
const assistantText = document.getElementById("assistant-text");
const userText = document.getElementById("user-text");

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  assistantText.innerText =
    "Speech Recognition is not supported in this browser.";
} else {

  const recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.lang = "en-US";
  recognition.interimResults = false;

  function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);

    speech.volume = 1;
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

    assistantText.innerText = text;
  }

  function wishUser() {
    let hour = new Date().getHours();

    if (hour < 12) {
      speak("Good Morning! I am Nova AI.");
    } else if (hour < 18) {
      speak("Good Afternoon! I am Nova AI.");
    } else {
      speak("Good Evening! I am Nova AI.");
    }
  }

  window.addEventListener("load", () => {
    wishUser();
  });

  micBtn.addEventListener("click", () => {

    try {
      recognition.start();
      micBtn.classList.add("listening");
      assistantText.innerText = "Listening...";
    } catch (error) {
      console.log(error);
    }

  });

  recognition.onstart = () => {
    console.log("Voice recognition started");
  };

  recognition.onresult = (event) => {

    const transcript =
      event.results[0][0].transcript.toLowerCase();

    userText.innerText = transcript;

    takeCommand(transcript);
  };

  recognition.onerror = (event) => {

    console.log("Speech recognition error:", event.error);

    assistantText.innerText =
      "Microphone error: " + event.error;

    micBtn.classList.remove("listening");
  };

  recognition.onend = () => {
    micBtn.classList.remove("listening");
  };

  function takeCommand(message) {

    if (message.includes("open youtube")) {

      speak("Opening YouTube");

      window.open("https://youtube.com", "_blank");
    }

    else if (message.includes("open google")) {

      speak("Opening Google");

      window.open("https://google.com", "_blank");
    }

    else if (message.includes("open github")) {

      speak("Opening GitHub");

      window.open("https://github.com", "_blank");
    }

    else if (message.includes("time")) {

      let time = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      speak("The time is " + time);
    }

    else if (message.includes("date")) {

      let date = new Date().toLocaleDateString();

      speak("Today's date is " + date);
    }

    else if (message.includes("search")) {

      let searchQuery = message.replace("search", "");

      speak("Searching for " + searchQuery);

      window.open(
        `https://www.google.com/search?q=${searchQuery}`,
        "_blank"
      );
    }

    else {

      speak("Searching Google");

      window.open(
        `https://www.google.com/search?q=${message}`,
        "_blank"
      );
    }
  }
}
