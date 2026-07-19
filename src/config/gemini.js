// // javeedbhai2002
// const apikey="";
// // To run this code you need to install the following dependencies:
// // npm install @google/genai mime
// // npm install -D @types/node

// // import {
// //   GoogleGenAI,
// // } from '@google/genai';

// // async function main() {
// //   const ai = new GoogleGenAI({
// //     apiKey:"AIzaSyBvre5bImd3kWSPvN9R8R-OprWEDIN-8aw",
// //   });
// //   const config = {
// //     thinkingConfig: {
// //       thinkingBudget: -1,
// //     },
// //     responseMimeType: 'text/plain',
// //   };
// //   const model = 'gemini-2.5-pro';
// //   const contents = [
// //     {
// //       role: 'user',
// //       parts: [
// //         {
// //           text: `INSERT_INPUT_HERE`,
// //         },
// //       ],
// //     },
// //   ];

// //   const response = await ai.models.generateContentStream({
// //     model,
// //     config,
// //     contents,
// //   });
// //   let fileIndex = 0;
// //   for await (const chunk of response) {
// //     console.log(chunk.text);
// //   }
// // }

// // main();

// // ESM style
// import { GoogleGenAI } from '@google/genai';

// const API_KEY = "AIzaSyBvre5bImd3kWSPvN9R8R-OprWEDIN-8aw";
// const MODEL_NAME = "gemini-2.5-pro";

// async function main(prompt
// ) {
//   const ai = new GoogleGenAI({
//     apiKey: API_KEY,
//   });

//   const config = {
//     thinkingConfig: {
//       thinkingBudget: -1,
//     },
//     responseMimeType: 'text/plain',
//   };

//   const contents = [
//     {
//       role: 'user',
//       parts: [
//         {
//           text:prompt,
//         },
//       ],
//     },
//   ];

//   const response = await ai.models.generateContentStream({
//     model: MODEL_NAME,
//     config,
//     contents,
//   });

//   for await (const chunk of response) {
//     console.log(chunk.text);
//   }
// }

// exportmain();

// javeedbhai2002

// To run this code, install dependencies:
// npm install @google/genai mime
// npm install -D @types/node

import { GoogleGenAI } from '@google/genai';

const API_KEY = "AIzaSyBvre5bImd3kWSPvN9R8R-OprWEDIN-8aw";
const MODEL_NAME = "gemini-2.5-pro";

// ✅ Main function with prompt
async function main(prompt) {
  const ai = new GoogleGenAI({
    apiKey: API_KEY,
  });

  const config = {
    thinkingConfig: {
      thinkingBudget: -1,
    },
    responseMimeType: 'text/plain',
  };

  const contents = [
    {
      role: 'user',
      parts: [
        {
          text: prompt,
        },
      ],
    },
  ];

  const response = await ai.models.generateContentStream({
    model: MODEL_NAME,
    config,
    contents,
  });

  for await (const chunk of response) {
    console.log(chunk.text);
  }
}

// ✅ Call function with a test prompt
main("What is the capital of France?");
