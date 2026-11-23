
const courses = {
  "en-xh": {
    title: "Learn isiXhosa",
    subtitle: "English to isiXhosa",
    lessons: [
      {
        id: 1,
        unit: "Unit 1: Greetings",
        title: "Basic greetings",
        description: "Learn how to greet people.",
        level: "Beginner",
        questions: [
          {
            question: 'What does "Molo" mean?',
            options: ["Goodbye", "Hello", "Thank you", "Please"],
            answer: "Hello",
            explanation: "Molo is a greeting used when addressing one person."
          },
          {
            question: 'How do you say "Thank you" in isiXhosa?',
            options: ["Hamba", "Ewe", "Enkosi", "Hayi"],
            answer: "Enkosi",
            explanation: "Enkosi means thank you."
          },
          {
            question: 'What does "Unjani?" mean?',
            options: ["Where are you?", "How are you?", "What is this?", "Good night"],
            answer: "How are you?",
            explanation: "Unjani? is a way of asking one person how they are."
          }
        ]
      },
      {
        id: 2,
        unit: "Unit 1: Greetings",
        title: "Everyday expressions",
        description: "Learn useful everyday phrases.",
        level: "Beginner",
        questions: [
          {
            question: 'What does "Ewe" mean?',
            options: ["No", "Yes", "Maybe", "Goodbye"],
            answer: "Yes",
            explanation: "Ewe means yes."
          },
          {
            question: 'What does "Hayi" mean?',
            options: ["Yes", "Hello", "No", "Thanks"],
            answer: "No",
            explanation: "Hayi means no."
          },
          {
            question: 'What does "Hamba kakuhle" mean?',
            options: ["Go well", "Come here", "Thank you", "Good morning"],
            answer: "Go well",
            explanation: "Hamba kakuhle is a farewell expression."
          }
        ]
      }
    ]
  },

  "xh-en": {
    title: "Learn English",
    subtitle: "isiXhosa to English",
    lessons: [
      {
        id: 1,
        unit: "Unit 1: Greetings",
        title: "Basic greetings",
        description: "Learn basic English greetings.",
        level: "Beginner",
        questions: [
          {
            question: 'What does "Hello" mean in isiXhosa?',
            options: ["Molo", "Enkosi", "Hayi", "Ewe"],
            answer: "Molo",
            explanation: "Molo means hello when greeting one person."
          },
          {
            question: 'What does "Thank you" mean in isiXhosa?',
            options: ["Hamba", "Enkosi", "Unjani", "Hayi"],
            answer: "Enkosi",
            explanation: "Enkosi means thank you."
          },
          {
            question: 'What does "How are you?" mean in isiXhosa?',
            options: ["Unjani?", "Molo", "Ewe", "Hamba"],
            answer: "Unjani?",
            explanation: "Unjani? means how are you?"
          }
        ]
      },
      {
        id: 2,
        unit: "Unit 1: Greetings",
        title: "Everyday expressions",
        description: "Practise common English expressions.",
        level: "Beginner",
        questions: [
          {
            question: 'What does "Yes" mean in isiXhosa?',
            options: ["Hayi", "Ewe", "Enkosi", "Molo"],
            answer: "Ewe",
            explanation: "Ewe means yes."
          },
          {
            question: 'What does "No" mean in isiXhosa?',
            options: ["Ewe", "Molo", "Hayi", "Enkosi"],
            answer: "Hayi",
            explanation: "Hayi means no."
          },
          {
            question: 'What does "Go well" mean in isiXhosa?',
            options: ["Unjani?", "Hamba kakuhle", "Enkosi", "Molo"],
            answer: "Hamba kakuhle",
            explanation: "Hamba kakuhle is a farewell expression."
          }
        ]
      }
    ]
  }
};

module.exports = { courses }