// src/components/Voice.jsx
import React from 'react';

export default function Voice() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-100 to-white">
      <iframe
        src="/voice.html"
        title="Voice Survey"
        className="w-full max-w-3xl h-[90vh] border-0 rounded shadow-lg"
      ></iframe>
    </div>
  );
}






// import React, { useState } from 'react';

// export default function Voice({ onSurveyComplete, onLogin }) {
//   const questions = [
//     "What is your name?",
//     "Do you usually stay up late or wake up early? Just say 'night owl' or 'early bird'.",
//     "How clean do you like to keep your space? You can say 'high', 'moderate', or 'low'.",
//     "How much noise can you tolerate in your room? Say 'low', 'moderate', or 'high'.",
//     "Are you someone who enjoys socializing with your roommates, or do you prefer privacy? You can say 'introvert', 'moderate', or 'extrovert'.",
//     "What time do you usually work or study—morning, evening, or night?"
//   ];

//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [progress, setProgress] = useState(1);

//   const handleSubmit = () => {
//     if (currentQuestionIndex < questions.length - 1) {
//       setCurrentQuestionIndex(currentQuestionIndex + 1);
//       setProgress(progress + 1);
//     } else {
//       onSurveyComplete();
//     }
//   };

//   const handleLogin = () => {
//     onLogin();
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-100 to-white">
//       <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
//         <div className="flex justify-between items-center mb-4 bg-blue-700 text-white p-2 rounded-t-lg">
//           <h2 className="text-2xl font-bold">VoicePreferences</h2>
//           <span className="cursor-pointer text-sm hover:underline" onClick={handleLogin}>
//             Login
//           </span>
//         </div>
//         <div className="text-center mb-6">
//           <p className="text-gray-600 flex items-center justify-center">
//             <svg className="w-8 h-8 mr-2" fill="none" viewBox="0 0 24 24">
//               <path d="M9 4c-2.76 0-5 2.24-5 5v6c0 2.76 2.24 5 5 5h6c2.76 0 5-2.24 5-5V9c0-2.76-2.24-5-5-5H9zm0 2h6c1.66 0 3 1.34 3 3v6c0 1.66-1.34 3-3 3H9c-1.66 0-3-1.34-3-3V9c0-1.66 1.34-3 3-3zm3 10a2 2 0 100-4 2 2 0 000 4z" fill="#007BFF"/>
//               <path d="M9 4v2h6V4H9zm0 14v2h6v-2H9z" fill="#333"/>
//               <path d="M15 10l2 2 2-2h-4zm-6 0l-2 2-2-2h4z" fill="#666"/>
//               <path d="M17 12l1.5 1.5 1.5-1.5h-3zm-8 0l-1.5 1.5-1.5-1.5h3z" fill="#666"/>
//             </svg>
//             <strong>"Tell us about your living preferences!"</strong>
//           </p>
//           <div className="flex justify-center mt-4">
//             <button className="bg-purple-600 text-white p-4 rounded-full">
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v4a3 3 0 01-3 3z"></path>
//               </svg>
//             </button>
//           </div>
//           <p className="text-gray-500 mt-2">Press to Start Survey</p>
//         </div>
//         <div className="mb-4">
//           <p className="text-gray-600">QUESTION DISPLAY AREA:</p>
//           <div className="bg-gray-50 p-4 rounded mt-2">
//             <p className="text-lg">{questions[currentQuestionIndex]}</p>
//           </div>
//         </div>
//         <div className="mb-4">
//           <p className="text-gray-600">Progress</p>
//           <div className="w-full bg-gray-200 rounded-full h-2.5">
//             <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: `${(progress / 6) * 100}%` }}></div>
//           </div>
//           <p className="text-right text-gray-500 text-sm">{progress}/6</p>
//         </div>
//         <button
//           onClick={handleSubmit}
//           className="w-full bg-white text-purple-600 border border-purple-600 py-2 rounded hover:bg-purple-600 hover:text-white transition"
//         >
//           Submit Manually
//         </button>
//       </div>
//     </div>
//   );
// }