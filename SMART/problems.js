window.onload = function() {

  const lessons = {
    "Trigonometric Identities": [
      { question: "Simplify sin²θ + cos²θ", answer: "1" },
      { question: "Express tan²θ in terms of sec²θ", answer: "tan²θ = sec²θ - 1" },
      { question: "Simplify 1 + cot²θ", answer: "csc²θ" },
      { question: "Prove sin2θ = 2sinθcosθ", answer: "Double angle identity" },
      { question: "Simplify sin²θ - cos²θ", answer: "-cos2θ" },
      { question: "Express 1 - sin²θ", answer: "cos²θ" },
      { question: "Simplify cos2θ in terms of cos²θ", answer: "cos2θ = 2cos²θ - 1" },
      { question: "Simplify cos2θ in terms of sin²θ", answer: "cos2θ = 1 - 2sin²θ" },
      { question: "Express tan2θ", answer: "tan2θ = 2tanθ / (1 - tan²θ)" },
      { question: "Simplify sin³θ + cos³θ", answer: "(sinθ + cosθ)(1 - sinθcosθ)" }
    ],
    "Right Triangle": [
      { question: "In a right triangle, sinθ = opposite/hypotenuse. Find cosθ if sinθ = 3/5", answer: "cosθ = 4/5" },
      { question: "Find tanθ if opposite = 7, adjacent = 24", answer: "tanθ = 7/24" },
      { question: "Hypotenuse = 13, opposite = 5. Find sinθ and cosθ", answer: "sinθ = 5/13, cosθ = 12/13" },
      { question: "Find missing side if adjacent = 9, angle = 30°", answer: "opposite = 9*tan30° ≈ 5.2" },
      { question: "Right triangle, opposite = 8, hypotenuse = 17. Find cosθ", answer: "cosθ = 15/17" },
      { question: "tanθ = 3/4. Find sinθ", answer: "sinθ = 3/5" },
      { question: "Right triangle, angle = 45°. Find sinθ, cosθ, tanθ", answer: "sinθ = cosθ = √2/2, tanθ = 1" },
      { question: "Hypotenuse = 10, adjacent = 6. Find angle θ", answer: "θ = cos⁻¹(6/10) ≈ 53.13°" },
      { question: "Right triangle, opposite = 12, adjacent = 5. Find tanθ", answer: "tanθ = 12/5" },
      { question: "Hypotenuse = 25, opposite = 7. Find cosθ", answer: "cosθ = 24/25" }
    ]
  };

  const container = document.getElementById("problemsContainer");

  for (let lesson in lessons) {
    container.innerHTML += `<h2 style="text-align:center;">${lesson}</h2>`;

    lessons[lesson].forEach((item, index) => {
      container.innerHTML += `
        <div class="problem">
          <p><b>Q${index + 1}:</b> ${item.question}</p>
          <button onclick="showAnswer('${lesson}', ${index})">Show Answer</button>
          <p id="${lesson}-${index}" class="answer" style="display:none;"><b>Answer:</b> ${item.answer}</p>
        </div>
        <hr>
      `;
    });
  }
};

function showAnswer(lesson, index) {
  const ans = document.getElementById(`${lesson}-${index}`);
  ans.style.display = (ans.style.display === "none") ? "block" : "none";
}