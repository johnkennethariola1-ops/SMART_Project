window.onload = function() {

  // List of quiz questions
  const quiz = [
    {
      question: "sin(30°) = ?",
      choices: ["1/2", "1", "0"],
      answer: "1/2",
      topic: "sin"
    },
    {
      question: "cos(0°) = ?",
      choices: ["0", "1", "1/2"],
      answer: "1",
      topic: "cos"
    },
    {
      question: "tan(45°) = ?",
      choices: ["1", "0", "√3"],
      answer: "1",
      topic: "tan"
    }
  ];

  // Show quiz questions inside the page
  let quizBox = document.getElementById("quizBox");

  quiz.forEach(function(q, index) {
    quizBox.innerHTML += `<p>${q.question}</p>`;
    q.choices.forEach(function(choice) {
      quizBox.innerHTML += `
        <label>
          <input type="radio" name="q${index}" value="${choice}">
          ${choice}
        </label><br>
      `;
    });
    quizBox.innerHTML += `<hr>`; // Adds a line between questions
  });

  // Function that runs when user clicks "Submit Quiz"
  window.submitQuiz = function() {
    let score = 0;

    // Track correct/total per topic
    let topicCorrectCount = {};
    let topicTotalCount = {};

    quiz.forEach(q => {
      topicCorrectCount[q.topic] = 0;
      topicTotalCount[q.topic] = 0;
    });

    // Check answers
    quiz.forEach(function(q, index) {
      let selected = document.querySelector(`input[name="q${index}"]:checked`);
      topicTotalCount[q.topic]++;
      if (selected && selected.value === q.answer) {
        score++;
        topicCorrectCount[q.topic]++;
      }
    });

    // Show total score
    document.getElementById("result").innerHTML =
      "<h3>Your Score: " + score + " / " + quiz.length + "</h3>";

    // Show strength & weakness + advice
    const adviceMessages = {
      sin: "Review sine function formulas and practice angle problems.",
      cos: "Focus on cosine identities and related angle values.",
      tan: "Practice tangent ratios and remember special angle values."
    };

    let summary = "<h3>Topic Strength & Weakness Analysis</h3>";
    let adviceSummary = "<h3>Study Advice</h3>";

    for (let topic in topicTotalCount) {
      let correct = topicCorrectCount[topic];
      let total = topicTotalCount[topic];
      let percent = (correct / total) * 100;

      // Strength / Weakness label
      if (percent >= 70) {
        summary += `<p><b>${topic.toUpperCase()}</b>: ${correct} / ${total} correct (${percent.toFixed(0)}%) - Strength 👍</p>`;
      } else if (percent >= 40) {
        summary += `<p><b>${topic.toUpperCase()}</b>: ${correct} / ${total} correct (${percent.toFixed(0)}%) - Average ⚠️</p>`;
        adviceSummary += `<p><b>${topic.toUpperCase()}</b>: ${adviceMessages[topic]}</p>`;
      } else {
        summary += `<p><b>${topic.toUpperCase()}</b>: ${correct} / ${total} correct (${percent.toFixed(0)}%) - Weak 👎</p>`;
        adviceSummary += `<p><b>${topic.toUpperCase()}</b>: ${adviceMessages[topic]}</p>`;
      }
    }

    // Encouragement based on overall score
    let encouragement = "";
    let percentScore = (score / quiz.length) * 100;

    if (percentScore >= 80) {
      encouragement = "Excellent work! Keep up the great practice! 🎉";
    } else if (percentScore >= 50) {
      encouragement = "Good effort! Review your weaker topics to improve even more. 👍";
    } else {
      encouragement = "Don't worry! Keep practicing, and you'll improve. 💪";
    }

    // Show summary, advice, and encouragement
    document.getElementById("result").innerHTML += summary + adviceSummary + `<h3>Encouragement</h3><p>${encouragement}</p>`;
  };

};