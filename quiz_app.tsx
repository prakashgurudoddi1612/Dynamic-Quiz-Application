import React, { useState, useEffect } from 'react';
import { Timer, Trophy, Award, Clock, CheckCircle, XCircle, BarChart3 } from 'lucide-react';

const QuizApp = () => {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timePerQuestion, setTimePerQuestion] = useState({});
  const [timer, setTimer] = useState(30);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());

  // Quiz Questions Database
  const quizData = {
    javascript: {
      easy: [
        { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"], correct: 0 },
        { q: "Which symbol is used for comments in JavaScript?", options: ["//", "#", "/*", "Both // and /*"], correct: 3 },
        { q: "What is 2 + 2?", options: ["3", "4", "5", "6"], correct: 1 },
        { q: "Which tag is used for creating a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], correct: 1 },
        { q: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], correct: 1 }
      ],
      medium: [
        { q: "Which method is used to add an element at the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], correct: 0 },
        { q: "What is the result of '2' + 2 in JavaScript?", options: ["4", "22", "Error", "NaN"], correct: 1 },
        { q: "Which keyword is used to declare a constant in JavaScript?", options: ["var", "let", "const", "static"], correct: 2 },
        { q: "What is closure in JavaScript?", options: ["A loop structure", "Function with access to outer scope", "Type of variable", "Error handling"], correct: 1 },
        { q: "Which method converts JSON to object?", options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"], correct: 0 }
      ],
      hard: [
        { q: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correct: 1 },
        { q: "Which design pattern is Promise based on?", options: ["Singleton", "Observer", "Factory", "Strategy"], correct: 1 },
        { q: "What does 'use strict' do?", options: ["Makes code faster", "Enables strict mode", "Fixes errors", "Nothing"], correct: 1 },
        { q: "What is Event Loop in JavaScript?", options: ["Loop syntax", "Concurrency model", "DOM event", "Array method"], correct: 1 },
        { q: "What is hoisting in JavaScript?", options: ["Moving code up", "Variable declaration moved to top", "Function optimization", "Error handling"], correct: 1 }
      ]
    },
    python: {
      easy: [
        { q: "What is the extension of Python files?", options: [".py", ".python", ".pt", ".pyt"], correct: 0 },
        { q: "Which keyword is used to define a function?", options: ["function", "def", "func", "define"], correct: 1 },
        { q: "What is 10 / 2 in Python 3?", options: ["5", "5.0", "5.00", "Error"], correct: 1 },
        { q: "Which data type is ordered and changeable?", options: ["Tuple", "Set", "List", "Dictionary"], correct: 2 },
        { q: "What is used to start a comment in Python?", options: ["//", "#", "/*", "<!--"], correct: 1 }
      ],
      medium: [
        { q: "What is a lambda function?", options: ["Named function", "Anonymous function", "Class method", "Built-in function"], correct: 1 },
        { q: "Which method adds element to a list?", options: ["add()", "append()", "insert()", "push()"], correct: 1 },
        { q: "What is list comprehension?", options: ["List method", "Concise way to create lists", "List property", "Import statement"], correct: 1 },
        { q: "What does 'self' represent in a class?", options: ["Class itself", "Instance of class", "Method", "Attribute"], correct: 1 },
        { q: "Which keyword is used for exception handling?", options: ["catch", "except", "error", "handle"], correct: 1 }
      ],
      hard: [
        { q: "What is GIL in Python?", options: ["Graphics Library", "Global Interpreter Lock", "General Input Loop", "Garbage Interface Layer"], correct: 1 },
        { q: "What is monkey patching?", options: ["Bug fixing", "Dynamic modification at runtime", "Code optimization", "Testing method"], correct: 1 },
        { q: "What is metaclass in Python?", options: ["Parent class", "Class of a class", "Abstract class", "Interface"], correct: 1 },
        { q: "What is decorator in Python?", options: ["Design pattern", "Function modifier", "Class type", "Module"], correct: 1 },
        { q: "What is generator in Python?", options: ["Random number creator", "Iterator using yield", "Class constructor", "Module loader"], correct: 1 }
      ]
    }
  };

  const questions = category && difficulty ? quizData[category][difficulty] : [];

  useEffect(() => {
    let interval;
    if (quizStarted && !quizCompleted && timer > 0) {
      interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
    } else if (timer === 0 && quizStarted && !quizCompleted) {
      handleNextQuestion();
    }
    return () => clearInterval(interval);
  }, [timer, quizStarted, quizCompleted]);

  const startQuiz = () => {
    if (category && difficulty) {
      setQuizStarted(true);
      setCurrentQuestion(0);
      setSelectedAnswers({});
      setTimePerQuestion({});
      setQuizCompleted(false);
      setTimer(30);
      setQuestionStartTime(Date.now());
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: answerIndex
    });
  };

  const handleNextQuestion = () => {
    const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
    setTimePerQuestion({
      ...timePerQuestion,
      [currentQuestion]: timeSpent
    });

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTimer(30);
      setQuestionStartTime(Date.now());
    } else {
      submitQuiz();
    }
  };

  const submitQuiz = () => {
    const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
    setTimePerQuestion({
      ...timePerQuestion,
      [currentQuestion]: timeSpent
    });
    setQuizCompleted(true);
  };

  const calculateResults = () => {
    let correct = 0;
    let incorrect = 0;
    let totalTime = 0;

    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correct) {
        correct++;
      } else {
        incorrect++;
      }
      totalTime += timePerQuestion[index] || 0;
    });

    return { correct, incorrect, totalTime, total: questions.length };
  };

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8" id="landing-page">
            <div className="text-center mb-8">
              <Trophy className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
              <h1 className="text-4xl font-bold text-gray-800 mb-2">Dynamic Quiz Application</h1>
              <p className="text-gray-600">Test your knowledge with timed challenges</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Category
                </label>
                <select
                  id="category-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none"
                >
                  <option value="">Choose a category</option>
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Difficulty
                </label>
                <select
                  id="difficulty-select"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none"
                >
                  <option value="">Choose difficulty</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <button
                id="start-quiz-btn"
                onClick={startQuiz}
                disabled={!category || !difficulty}
                className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Start Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (quizCompleted) {
    const results = calculateResults();
    const percentage = ((results.correct / results.total) * 100).toFixed(1);

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8" id="result-page">
            <div className="text-center mb-8">
              <Award className="w-20 h-20 text-indigo-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Completed!</h2>
              <p className="text-gray-600">Here's your performance analysis</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-green-50 rounded-xl p-6 text-center">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-green-600" id="correct-answers">{results.correct}</div>
                <div className="text-sm text-gray-600">Correct Answers</div>
              </div>

              <div className="bg-red-50 rounded-xl p-6 text-center">
                <XCircle className="w-12 h-12 text-red-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-red-600" id="incorrect-answers">{results.incorrect}</div>
                <div className="text-sm text-gray-600">Incorrect Answers</div>
              </div>

              <div className="bg-indigo-50 rounded-xl p-6 text-center">
                <Trophy className="w-12 h-12 text-indigo-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-indigo-600" id="total-score">{percentage}%</div>
                <div className="text-sm text-gray-600">Total Score</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <Clock className="w-6 h-6 mr-2" />
                Time Analysis
              </h3>
              <div className="space-y-3">
                {questions.map((q, index) => (
                  <div key={index} className="flex items-center justify-between bg-white p-3 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="font-semibold text-gray-700">Q{index + 1}</span>
                      {selectedAnswers[index] === q.correct ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div className="text-gray-600">
                      {timePerQuestion[index] || 0}s
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-700">Total Time:</span>
                  <span className="text-lg font-bold text-indigo-600" id="total-time">{results.totalTime}s</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setQuizStarted(false);
                setCategory('');
                setDifficulty('');
              }}
              className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-indigo-700 transition-colors"
            >
              Take Another Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex justify-between items-center mb-6">
            <div className="text-sm font-semibold text-gray-600">
              Question {currentQuestion + 1} of {questions.length}
            </div>
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${timer <= 10 ? 'bg-red-100 text-red-600' : 'bg-indigo-100 text-indigo-600'}`}>
              <Timer className="w-5 h-5" />
              <span className="font-bold text-lg" id="timer">{timer}s</span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6" id="question-text">
              {currentQ.q}
            </h3>

            <div className="space-y-3">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  id={`option-${index}`}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedAnswers[currentQuestion] === index
                      ? 'border-indigo-600 bg-indigo-50'
                      : 'border-gray-300 hover:border-indigo-400'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                      selectedAnswers[currentQuestion] === index
                        ? 'border-indigo-600 bg-indigo-600'
                        : 'border-gray-400'
                    }`}>
                      {selectedAnswers[currentQuestion] === index && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-gray-800">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex space-x-2">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full ${
                    index === currentQuestion
                      ? 'bg-indigo-600'
                      : selectedAnswers[index] !== undefined
                      ? 'bg-green-400'
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            {currentQuestion === questions.length - 1 ? (
              <button
                id="submit-btn"
                onClick={submitQuiz}
                disabled={selectedAnswers[currentQuestion] === undefined}
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Submit Quiz
              </button>
            ) : (
              <button
                id="next-btn"
                onClick={handleNextQuestion}
                disabled={selectedAnswers[currentQuestion] === undefined}
                className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Next Question
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizApp;