// Comprehensive question database for all maths topics
const mathsQuestions = {
    'numbers-basic': [
        // Numbers to 100 - Basic counting and recognition (10 Manual Questions)
        { question: "What number comes after 5?", options: ["4", "6", "7", "8"], answer: "6", type: "multiple-choice" },
        { question: "What number comes before 10?", options: ["8", "9", "11", "12"], answer: "9", type: "multiple-choice" },
        { question: "Count: 🍎🍎🍎🍎🍎", options: ["4", "5", "6", "7"], answer: "5", type: "multiple-choice" },
        { question: "Which number is bigger: 15 or 12?", options: ["15", "12", "Same", "Can't tell"], answer: "15", type: "multiple-choice" },
        { question: "What number is this: twenty-three?", options: ["32", "23", "33", "22"], answer: "23", type: "multiple-choice" },
        { question: "Count backwards from 10: 10, 9, 8, ?", options: ["6", "7", "5", "9"], answer: "7", type: "multiple-choice" },
        { question: "How many tens are in 40?", options: ["3", "4", "5", "6"], answer: "4", type: "multiple-choice" },
        { question: "What is 10 more than 25?", options: ["15", "35", "30", "20"], answer: "35", type: "multiple-choice" },
        { question: "Which number is smallest: 67, 76, 57?", options: ["67", "76", "57", "All same"], answer: "57", type: "multiple-choice" },
        { question: "What number is between 18 and 20?", options: ["17", "19", "21", "16"], answer: "19", type: "multiple-choice" },
        
        // Auto-generated 90 questions to make a total of 100
        ...Array.from({ length: 90 }, (_, i) => {
            const questionType = i % 4;
            if (questionType === 0) { // What number comes after X?
                const num = Math.floor(Math.random() * 98) + 1;
                const answer = num + 1;
                return {
                    question: `What number comes after ${num}?`,
                    options: [`${answer}`, `${num - 1}`, `${answer + 1}`, `${num}`].sort(() => Math.random() - 0.5),
                    answer: `${answer}`,
                    type: "multiple-choice"
                };
            } else if (questionType === 1) { // Which number is smaller: X or Y?
                const num1 = Math.floor(Math.random() * 100);
                let num2 = Math.floor(Math.random() * 100);
                while (num1 === num2) { num2 = Math.floor(Math.random() * 100); }
                const answer = Math.min(num1, num2);
                return {
                    question: `Which number is smaller: ${num1} or ${num2}?`,
                    options: [`${num1}`, `${num2}`, "Same", "Can't tell"],
                    answer: `${answer}`,
                    type: "multiple-choice"
                };
            } else if (questionType === 2) { // How many tens are in X0?
                const tens = Math.floor(Math.random() * 9) + 1;
                const num = tens * 10;
                return {
                    question: `How many tens are in ${num}?`,
                    options: [`${tens}`, `${tens - 1}`, `${tens + 1}`, `1`].sort(() => Math.random() - 0.5),
                    answer: `${tens}`,
                    type: "multiple-choice"
                };
            } else { // What is 10 less than X?
                const num = Math.floor(Math.random() * 90) + 10;
                const answer = num - 10;
                return {
                    question: `What is 10 less than ${num}?`,
                    options: [`${answer}`, `${num + 10}`, `${answer + 1}`, `${num}`].sort(() => Math.random() - 0.5),
                    answer: `${answer}`,
                    type: "multiple-choice"
                };
            }
        })
    ],

    'counting-objects': [
        // Counting up to 100 objects (10 Manual Questions)
        { question: "Count the stars: ⭐⭐⭐⭐⭐⭐", options: ["5", "6", "7", "8"], answer: "6", type: "multiple-choice" },
        { question: "How many circles? ⭕⭕⭕⭕⭕⭕⭕⭕", options: ["7", "8", "9", "10"], answer: "8", type: "multiple-choice" },
        { question: "Count the hearts: 💖💖💖💖💖💖💖💖💖💖", options: ["9", "10", "11", "12"], answer: "10", type: "multiple-choice" },
        { question: "How many flowers? 🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸", options: ["14", "15", "16", "17"], answer: "15", type: "multiple-choice" },
        { question: "Count the dots: • • • • • • • • • • • • • • • • • • • •", options: ["19", "20", "21", "22"], answer: "20", type: "multiple-choice" },
        { question: "How many triangles? 🔺🔺🔺🔺🔺🔺🔺", options: ["6", "7", "8", "9"], answer: "7", type: "multiple-choice" },
        { question: "Count the squares: ⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜", options: ["11", "12", "13", "14"], answer: "12", type: "multiple-choice" },
        { question: "How many diamonds? 💎💎💎💎💎💎💎💎💎", options: ["8", "9", "10", "11"], answer: "9", type: "multiple-choice" },
        { question: "Count the balloons: 🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈", options: ["13", "14", "15", "16"], answer: "14", type: "multiple-choice" },
        { question: "How many books? 📚📚📚📚📚📚📚📚📚📚📚", options: ["10", "11", "12", "13"], answer: "11", type: "multiple-choice" },
        
        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const count = (i % 25) + 2; // Count between 2 and 26
            const emoji = ['🍎', '🌟', '🎵', '🏀', '🌈', '🦋', '🍕', '🎯', '🎨', '🎪'][i % 10];
            const emojiString = emoji.repeat(count);
            return {
                question: `Count the objects: ${emojiString}`,
                options: [`${count - 1}`, `${count}`, `${count + 1}`, `${count + 2}`].sort(() => Math.random() - 0.5),
                answer: `${count}`,
                type: "multiple-choice"
            };
        })
    ],

    'comparing-ordering': [
        // Comparing and ordering numbers (10 Manual Questions)
        { question: "Which is bigger: 25 or 52?", options: ["25", "52", "Same", "Can't tell"], answer: "52", type: "multiple-choice" },
        { question: "Put in order (smallest first): 15, 8, 23", options: ["8, 15, 23", "15, 8, 23", "23, 15, 8", "8, 23, 15"], answer: "8, 15, 23", type: "multiple-choice" },
        { question: "Which is smallest: 34, 43, 24?", options: ["34", "43", "24", "All same"], answer: "24", type: "multiple-choice" },
        { question: "What comes between 67 and 69?", options: ["66", "68", "70", "65"], answer: "68", type: "multiple-choice" },
        { question: "Which is larger: 78 or 87?", options: ["78", "87", "Same", "Neither"], answer: "87", type: "multiple-choice" },
        { question: "Order from biggest to smallest: 12, 21, 2", options: ["21, 12, 2", "2, 12, 21", "12, 21, 2", "21, 2, 12"], answer: "21, 12, 2", type: "multiple-choice" },
        { question: "Which number is between 45 and 47?", options: ["44", "46", "48", "45"], answer: "46", type: "multiple-choice" },
        { question: "Compare: 56 __ 65", options: ["<", ">", "=", "≠"], answer: "<", type: "multiple-choice" },
        { question: "Which is the middle number when ordered: 19, 15, 17?", options: ["19", "15", "17", "16"], answer: "17", type: "multiple-choice" },
        { question: "Put in order (smallest first): 91, 19, 9", options: ["9, 19, 91", "91, 19, 9", "19, 9, 91", "9, 91, 19"], answer: "9, 19, 91", type: "multiple-choice" },
        
        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const num1 = Math.floor(Math.random() * 100);
            let num2 = Math.floor(Math.random() * 100);
            while (num1 === num2) { num2 = Math.floor(Math.random() * 100); }
            const larger = Math.max(num1, num2);
            return {
                question: `Which is bigger: ${num1} or ${num2}?`,
                options: [`${num1}`, `${num2}`, "Same", "Can't tell"],
                answer: `${larger}`,
                type: "multiple-choice"
            };
        })
    ],

    'number-words': [
        // Numbers in words, rounding (10 Manual Questions)
        { question: "What number is 'fifteen'?", options: ["14", "15", "16", "50"], answer: "15", type: "multiple-choice" },
        { question: "How do you write 23 in words?", options: ["twenty-two", "twenty-three", "thirty-two", "thirteen"], answer: "twenty-three", type: "multiple-choice" },
        { question: "What is 'forty-seven' as a number?", options: ["74", "47", "57", "37"], answer: "47", type: "multiple-choice" },
        { question: "Round 18 to the nearest 10", options: ["10", "20", "15", "25"], answer: "20", type: "multiple-choice" },
        { question: "Round 34 to the nearest 10", options: ["30", "40", "35", "25"], answer: "30", type: "multiple-choice" },
        { question: "What number is 'sixty-one'?", options: ["16", "61", "71", "60"], answer: "61", type: "multiple-choice" },
        { question: "How do you write 89 in words?", options: ["eighty-eight", "eighty-nine", "ninety-eight", "ninety-nine"], answer: "eighty-nine", type: "multiple-choice" },
        { question: "Round 55 to the nearest 10", options: ["50", "60", "55", "65"], answer: "60", type: "multiple-choice" },
        { question: "What is 'thirty-six' as a number?", options: ["63", "36", "46", "26"], answer: "36", type: "multiple-choice" },
        { question: "Round 72 to the nearest 10", options: ["70", "80", "75", "65"], answer: "70", type: "multiple-choice" },
        
        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const numbers = [
                { word: "twelve", num: "12" }, { word: "eighteen", num: "18" }, { word: "twenty-four", num: "24" },
                { word: "thirty-nine", num: "39" }, { word: "fifty-two", num: "52" }, { word: "sixty-eight", num: "68" },
                { word: "seventy-five", num: "75" }, { word: "eighty-three", num: "83" }, { word: "ninety-seven", num: "97" }
            ];
            const selected = numbers[i % numbers.length];
            const numValue = parseInt(selected.num);
            const wrongOptions = [`${numValue + 1}`, `${numValue - 1}`, `${numValue + 10}`];
            return {
                question: `What number is '${selected.word}'?`,
                options: [selected.num, ...wrongOptions.slice(0, 3)].sort(() => Math.random() - 0.5),
                answer: selected.num,
                type: "multiple-choice"
            };
        })
    ],

    'fractions-numbers': [
        // Fractions of numbers (10 Manual Questions)
        { question: "What is half of 10?", options: ["4", "5", "6", "7"], answer: "5", type: "multiple-choice" },
        { question: "What is half of 8?", options: ["3", "4", "5", "6"], answer: "4", type: "multiple-choice" },
        { question: "What is a quarter of 12?", options: ["2", "3", "4", "6"], answer: "3", type: "multiple-choice" },
        { question: "What is half of 16?", options: ["6", "7", "8", "9"], answer: "8", type: "multiple-choice" },
        { question: "What is a quarter of 8?", options: ["1", "2", "3", "4"], answer: "2", type: "multiple-choice" },
        { question: "What is half of 20?", options: ["8", "9", "10", "11"], answer: "10", type: "multiple-choice" },
        { question: "What is a quarter of 16?", options: ["3", "4", "5", "6"], answer: "4", type: "multiple-choice" },
        { question: "What is half of 14?", options: ["6", "7", "8", "9"], answer: "7", type: "multiple-choice" },
        { question: "What is a quarter of 20?", options: ["4", "5", "6", "7"], answer: "5", type: "multiple-choice" },
        { question: "What is half of 18?", options: ["8", "9", "10", "11"], answer: "9", type: "multiple-choice" },
        
        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            if (i % 2 === 0) { // Half of a number
                const num = (Math.floor(Math.random() * 20) + 1) * 2; // Even number up to 40
                const half = num / 2;
                return {
                    question: `What is half of ${num}?`,
                    options: [`${half - 1}`, `${half}`, `${half + 1}`, `${half + 2}`].sort(() => Math.random() - 0.5),
                    answer: `${half}`,
                    type: "multiple-choice"
                };
            } else { // Quarter of a number
                const num = (Math.floor(Math.random() * 10) + 1) * 4; // Multiple of 4 up to 40
                const quarter = num / 4;
                return {
                    question: `What is a quarter of ${num}?`,
                    options: [`${quarter - 1}`, `${quarter}`, `${quarter + 1}`, `${quarter + 2}`].sort(() => Math.random() - 0.5),
                    answer: `${quarter}`,
                    type: "multiple-choice"
                };
            }
        })
    ],

    '3d-shapes': [
        // 3D shapes (10 Manual Questions)
        { question: "How many faces does a cube have?", options: ["4", "5", "6", "8"], answer: "6", type: "multiple-choice" },
        { question: "What 3D shape is a ball?", options: ["Cube", "Sphere", "Cylinder", "Cone"], answer: "Sphere", type: "multiple-choice" },
        { question: "How many edges does a cube have?", options: ["8", "10", "12", "6"], answer: "12", type: "multiple-choice" },
        { question: "What shape is a tin can?", options: ["Cube", "Sphere", "Cylinder", "Pyramid"], answer: "Cylinder", type: "multiple-choice" },
        { question: "How many vertices (corners) does a cube have?", options: ["6", "8", "10", "12"], answer: "8", type: "multiple-choice" },
        { question: "What 3D shape has a pointed top?", options: ["Cube", "Sphere", "Cylinder", "Cone"], answer: "Cone", type: "multiple-choice" },
        { question: "How many flat faces does a square-based pyramid have?", options: ["3", "4", "5", "6"], answer: "5", type: "multiple-choice" },
        { question: "What shape is a dice?", options: ["Cube", "Sphere", "Cylinder", "Cone"], answer: "Cube", type: "multiple-choice" },
        { question: "How many flat faces does a cylinder have?", options: ["0", "1", "2", "3"], answer: "2", type: "multiple-choice" },
        { question: "What 3D shape has no flat faces and no edges?", options: ["Cube", "Sphere", "Cylinder", "Cone"], answer: "Sphere", type: "multiple-choice" },

        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const shapes = [
                { name: "cube", faces: 6, edges: 12, vertices: 8 },
                { name: "cuboid", faces: 6, edges: 12, vertices: 8 },
                { name: "cylinder", faces: 3, edges: 2, vertices: 0 },
                { name: "cone", faces: 2, edges: 1, vertices: 1 },
                { name: "square-based pyramid", faces: 5, edges: 8, vertices: 5 }
            ];
            const shape = shapes[i % shapes.length];
            const properties = ["faces", "edges", "vertices"];
            const property = properties[i % properties.length];
            const answer = shape[property];
            return {
                question: `How many ${property} does a ${shape.name} have?`,
                options: [`${answer - 1}`, `${answer}`, `${answer + 1}`, `${answer + 2}`].sort(() => Math.random() - 0.5),
                answer: `${answer}`,
                type: "multiple-choice"
            };
        })
    ],

    '2d-shapes': [
        // 2D shapes and symmetry (10 Manual Questions)
        { question: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], answer: "3", type: "multiple-choice" },
        { question: "How many sides does a square have?", options: ["3", "4", "5", "6"], answer: "4", type: "multiple-choice" },
        { question: "What shape has 5 sides?", options: ["Triangle", "Square", "Pentagon", "Hexagon"], answer: "Pentagon", type: "multiple-choice" },
        { question: "How many corners does a rectangle have?", options: ["2", "3", "4", "5"], answer: "4", type: "multiple-choice" },
        { question: "What shape has 6 sides?", options: ["Pentagon", "Hexagon", "Octagon", "Square"], answer: "Hexagon", type: "multiple-choice" },
        { question: "How many straight sides does a circle have?", options: ["0", "1", "2", "Many"], answer: "0", type: "multiple-choice" },
        { question: "What shape has 8 sides?", options: ["Hexagon", "Heptagon", "Octagon", "Pentagon"], answer: "Octagon", type: "multiple-choice" },
        { question: "How many lines of symmetry does a square have?", options: ["2", "3", "4", "5"], answer: "4", type: "multiple-choice" },
        { question: "How many lines of symmetry does a circle have?", options: ["1", "4", "8", "Infinite"], answer: "Infinite", type: "multiple-choice" },
        { question: "Which shape has 4 equal sides and 4 right angles?", options: ["Rectangle", "Square", "Triangle", "Circle"], answer: "Square", type: "multiple-choice" },
        
        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const shapes = [
                { name: "triangle", sides: 3, corners: 3 }, { name: "square", sides: 4, corners: 4 },
                { name: "rectangle", sides: 4, corners: 4 }, { name: "pentagon", sides: 5, corners: 5 },
                { name: "hexagon", sides: 6, corners: 6 }, { name: "octagon", sides: 8, corners: 8 }
            ];
            const shape = shapes[i % shapes.length];
            const askSides = i % 2 === 0;
            const property = askSides ? "sides" : "corners";
            const answer = shape[property];
            return {
                question: `How many ${property} does a ${shape.name} have?`,
                options: [`${answer - 1}`, `${answer}`, `${answer + 1}`, `${answer + 2}`].sort(() => Math.random() - 0.5),
                answer: `${answer}`,
                type: "multiple-choice"
            };
        })
    ],

    'addition': [
        // Addition problems (10 Manual Questions)
        { question: "3 + 2 = ?", options: ["4", "5", "6", "7"], answer: "5", type: "multiple-choice" },
        { question: "7 + 4 = ?", options: ["10", "11", "12", "13"], answer: "11", type: "multiple-choice" },
        { question: "5 + 6 = ?", options: ["10", "11", "12", "13"], answer: "11", type: "multiple-choice" },
        { question: "8 + 3 = ?", options: ["10", "11", "12", "13"], answer: "11", type: "multiple-choice" },
        { question: "9 + 5 = ?", options: ["13", "14", "15", "16"], answer: "14", type: "multiple-choice" },
        { question: "6 + 7 = ?", options: ["12", "13", "14", "15"], answer: "13", type: "multiple-choice" },
        { question: "4 + 8 = ?", options: ["11", "12", "13", "14"], answer: "12", type: "multiple-choice" },
        { question: "15 + 3 = ?", options: ["17", "18", "19", "20"], answer: "18", type: "multiple-choice" },
        { question: "12 + 7 = ?", options: ["18", "19", "20", "21"], answer: "19", type: "multiple-choice" },
        { question: "25 + 4 = ?", options: ["28", "29", "30", "31"], answer: "29", type: "multiple-choice" },
        
        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const num1 = Math.floor(Math.random() * 20) + 1;
            const num2 = Math.floor(Math.random() * 20) + 1;
            const answer = num1 + num2;
            return {
                question: `${num1} + ${num2} = ?`,
                options: [`${answer - 1}`, `${answer}`, `${answer + 1}`, `${answer + 2}`].sort(() => Math.random() - 0.5),
                answer: `${answer}`,
                type: "multiple-choice"
            };
        })
    ],

    'subtraction': [
        // Subtraction problems (10 Manual Questions)
        { question: "8 - 3 = ?", options: ["4", "5", "6", "7"], answer: "5", type: "multiple-choice" },
        { question: "12 - 5 = ?", options: ["6", "7", "8", "9"], answer: "7", type: "multiple-choice" },
        { question: "15 - 7 = ?", options: ["7", "8", "9", "10"], answer: "8", type: "multiple-choice" },
        { question: "20 - 6 = ?", options: ["13", "14", "15", "16"], answer: "14", type: "multiple-choice" },
        { question: "18 - 9 = ?", options: ["8", "9", "10", "11"], answer: "9", type: "multiple-choice" },
        { question: "25 - 8 = ?", options: ["16", "17", "18", "19"], answer: "17", type: "multiple-choice" },
        { question: "30 - 12 = ?", options: ["17", "18", "19", "20"], answer: "18", type: "multiple-choice" },
        { question: "16 - 7 = ?", options: ["8", "9", "10", "11"], answer: "9", type: "multiple-choice" },
        { question: "22 - 6 = ?", options: ["15", "16", "17", "18"], answer: "16", type: "multiple-choice" },
        { question: "35 - 15 = ?", options: ["19", "20", "21", "22"], answer: "20", type: "multiple-choice" },
        
        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const num1 = Math.floor(Math.random() * 30) + 10;
            const num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
            const answer = num1 - num2;
            return {
                question: `${num1} - ${num2} = ?`,
                options: [`${answer - 1}`, `${answer}`, `${answer + 1}`, `${answer + 2}`].sort(() => Math.random() - 0.5),
                answer: `${answer}`,
                type: "multiple-choice"
            };
        })
    ],

    'multiplication': [
        // Multiplication problems (10 Manual Questions)
        { question: "2 × 3 = ?", options: ["5", "6", "7", "8"], answer: "6", type: "multiple-choice" },
        { question: "4 × 2 = ?", options: ["6", "7", "8", "9"], answer: "8", type: "multiple-choice" },
        { question: "3 × 5 = ?", options: ["14", "15", "16", "17"], answer: "15", type: "multiple-choice" },
        { question: "6 × 2 = ?", options: ["10", "11", "12", "13"], answer: "12", type: "multiple-choice" },
        { question: "5 × 4 = ?", options: ["18", "19", "20", "21"], answer: "20", type: "multiple-choice" },
        { question: "3 × 7 = ?", options: ["20", "21", "22", "23"], answer: "21", type: "multiple-choice" },
        { question: "8 × 2 = ?", options: ["14", "15", "16", "17"], answer: "16", type: "multiple-choice" },
        { question: "4 × 6 = ?", options: ["22", "23", "24", "25"], answer: "24", type: "multiple-choice" },
        { question: "7 × 3 = ?", options: ["20", "21", "22", "23"], answer: "21", type: "multiple-choice" },
        { question: "5 × 5 = ?", options: ["23", "24", "25", "26"], answer: "25", type: "multiple-choice" },
        
        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const num1 = Math.floor(Math.random() * 9) + 2; // 2 to 10
            const num2 = Math.floor(Math.random() * 9) + 2; // 2 to 10
            const answer = num1 * num2;
            return {
                question: `${num1} × ${num2} = ?`,
                options: [`${answer - 2}`, `${answer}`, `${answer + 1}`, `${answer + 2}`].sort(() => Math.random() - 0.5),
                answer: `${answer}`,
                type: "multiple-choice"
            };
        })
    ],

    'division': [
        // Division problems (10 Manual Questions)
        { question: "10 ÷ 2 = ?", options: ["4", "5", "6", "7"], answer: "5", type: "multiple-choice" },
        { question: "12 ÷ 3 = ?", options: ["3", "4", "5", "6"], answer: "4", type: "multiple-choice" },
        { question: "15 ÷ 5 = ?", options: ["2", "3", "4", "5"], answer: "3", type: "multiple-choice" },
        { question: "18 ÷ 6 = ?", options: ["2", "3", "4", "5"], answer: "3", type: "multiple-choice" },
        { question: "20 ÷ 4 = ?", options: ["4", "5", "6", "7"], answer: "5", type: "multiple-choice" },
        { question: "24 ÷ 8 = ?", options: ["2", "3", "4", "5"], answer: "3", type: "multiple-choice" },
        { question: "16 ÷ 4 = ?", options: ["3", "4", "5", "6"], answer: "4", type: "multiple-choice" },
        { question: "21 ÷ 7 = ?", options: ["2", "3", "4", "5"], answer: "3", type: "multiple-choice" },
        { question: "28 ÷ 4 = ?", options: ["6", "7", "8", "9"], answer: "7", type: "multiple-choice" },
        { question: "30 ÷ 6 = ?", options: ["4", "5", "6", "7"], answer: "5", type: "multiple-choice" },
        
        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const divisors = [2, 3, 4, 5, 6, 7, 8, 9, 10];
            const divisor = divisors[i % divisors.length];
            const quotient = Math.floor(Math.random() * 8) + 2;
            const dividend = divisor * quotient;
            return {
                question: `${dividend} ÷ ${divisor} = ?`,
                options: [`${quotient - 1}`, `${quotient}`, `${quotient + 1}`, `${quotient + 2}`].sort(() => Math.random() - 0.5),
                answer: `${quotient}`,
                type: "multiple-choice"
            };
        })
    ],

    'telling-time': [
        // Telling the time (10 Manual Questions)
        { question: "What time is shown on a clock with the big hand on 12 and small hand on 3?", options: ["2 o'clock", "3 o'clock", "4 o'clock", "12 o'clock"], answer: "3 o'clock", type: "multiple-choice" },
        { question: "What time is 30 minutes after 2:00?", options: ["2:30", "2:15", "3:00", "1:30"], answer: "2:30", type: "multiple-choice" },
        { question: "How many minutes are in one hour?", options: ["30", "60", "90", "100"], answer: "60", type: "multiple-choice" },
        { question: "What time is it when the big hand is on 6 and the small hand is between 7 and 8?", options: ["Half past 6", "Half past 7", "Half past 8", "7 o'clock"], answer: "Half past 7", type: "multiple-choice" },
        { question: "How many hours are in a full day?", options: ["12", "24", "36", "48"], answer: "24", type: "multiple-choice" },
        { question: "What time is 15 minutes past 4?", options: ["4:30", "4:15", "4:45", "5:00"], answer: "4:15", type: "multiple-choice" },
        { question: "Which hand on a clock is the minute hand?", options: ["The long hand", "The short hand", "The second hand", "None"], answer: "The long hand", type: "multiple-choice" },
        { question: "What time is 'quarter to 9'?", options: ["9:15", "8:45", "9:45", "8:15"], answer: "8:45", type: "multiple-choice" },
        { question: "How many seconds are in a minute?", options: ["30", "60", "100", "120"], answer: "60", type: "multiple-choice" },
        { question: "If it's 10:00 now, what time will it be in one hour?", options: ["10:30", "11:00", "9:00", "12:00"], answer: "11:00", type: "multiple-choice" },

        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const hour = (i % 12) + 1;
            const minuteType = i % 4;
            let timeString, readableTime, options;

            switch (minuteType) {
                case 0: // O'clock
                    timeString = `${hour}:00`;
                    readableTime = `${hour} o'clock`;
                    options = [`${hour-1} o'clock`, readableTime, `Half past ${hour}`, `${hour+1} o'clock`];
                    break;
                case 1: // Half past
                    timeString = `${hour}:30`;
                    readableTime = `Half past ${hour}`;
                    options = [`${hour} o'clock`, readableTime, `Quarter to ${hour+1}`, `Half past ${hour-1}`];
                    break;
                case 2: // Quarter past
                    timeString = `${hour}:15`;
                    readableTime = `Quarter past ${hour}`;
                    options = [`Half past ${hour}`, readableTime, `Quarter to ${hour}`, `${hour} o'clock`];
                    break;
                case 3: // Quarter to
                    const nextHour = hour === 12 ? 1 : hour + 1;
                    timeString = `${hour}:45`;
                    readableTime = `Quarter to ${nextHour}`;
                    options = [`Quarter past ${hour}`, readableTime, `Half past ${hour}`, `${nextHour} o'clock`];
                    break;
            }
            return {
                question: `What time is shown: ${timeString}?`,
                options: options.sort(() => Math.random() - 0.5),
                answer: readableTime,
                type: "multiple-choice"
            };
        })
    ],

    'money': [
        // Money questions (10 Manual Questions - assuming GBP for context)
        { question: "How many 1p coins make 10p?", options: ["5", "10", "20", "100"], answer: "10", type: "multiple-choice" },
        { question: "How many pence are in £1?", options: ["50p", "100p", "150p", "200p"], answer: "100p", type: "multiple-choice" },
        { question: "Which coin is worth more: 20p or 50p?", options: ["20p", "50p", "They are equal", "Cannot tell"], answer: "50p", type: "multiple-choice" },
        { question: "What is the total of a 10p coin and a 5p coin?", options: ["12p", "15p", "20p", "50p"], answer: "15p", type: "multiple-choice" },
        { question: "If you have 50p and spend 20p, how much is left?", options: ["20p", "30p", "40p", "70p"], answer: "30p", type: "multiple-choice" },
        { question: "What is 2 × £2?", options: ["£1", "£2", "£3", "£4"], answer: "£4", type: "multiple-choice" },
        { question: "Which of these is the most money?", options: ["£5", "50p", "£2", "100p"], answer: "£5", type: "multiple-choice" },
        { question: "How much is a £5 note and a £1 coin?", options: ["£4", "£5", "£6", "£51"], answer: "£6", type: "multiple-choice" },
        { question: "You have two 20p coins. How much money do you have?", options: ["20p", "22p", "30p", "40p"], answer: "40p", type: "multiple-choice" },
        { question: "What is 50p + 50p?", options: ["£1", "90p", "£1.50", "80p"], answer: "£1", type: "multiple-choice" },
        
        // Auto-generated 90 questions
        ...Array.from({ length: 90 }, (_, i) => {
            const coins = [1, 2, 5, 10, 20, 50];
            const coin1 = coins[i % coins.length];
            const coin2 = coins[(i + 1) % coins.length];
            const total = coin1 + coin2;
            return {
                question: `What is ${coin1}p + ${coin2}p?`,
                options: [`${total - 1}p`, `${total}p`, `${total + 5}p`, `${total + 1}p`].sort(() => Math.random() - 0.5),
                answer: `${total}p`,
                type: "multiple-choice"
            };
        })
    ],

    // These topics will be auto-generated to have exactly 100 questions each.
    'fractions-shapes': Array.from({ length: 100 }, (_, i) => {
        const parts = [2, 3, 4];
        const denominator = parts[i % parts.length];
        const numerator = Math.floor(Math.random() * denominator) + 1;
        const options = [`1/${denominator}`, `${numerator}/${denominator}`, `1/2`, `${denominator-1}/${denominator}`];
        const uniqueOptions = [...new Set(options)].sort(() => Math.random() - 0.5);
        while(uniqueOptions.length < 4) { uniqueOptions.push(`${Math.floor(Math.random() * 3)+1}/5`); }

        return {
            question: `A shape is split into ${denominator} equal parts. ${numerator} part(s) are shaded. What fraction is shaded?`,
            options: uniqueOptions.slice(0,4),
            answer: `${numerator}/${denominator}`,
            type: "multiple-choice"
        };
    }),

    'length': Array.from({ length: 100 }, (_, i) => {
        const num1 = Math.floor(Math.random() * 100) + 1;
        let num2 = Math.floor(Math.random() * 100) + 1;
        while(num1 === num2) { num2 = Math.floor(Math.random() * 100) + 1; }
        return {
            question: `Which is longer: ${num1}cm or ${num2}cm?`,
            options: [`${num1}cm`, `${num2}cm`, "Same", "Can't tell"],
            answer: `${Math.max(num1, num2)}cm`,
            type: "multiple-choice"
        };
    }),

    'patterns-probability': Array.from({ length: 100 }, (_, i) => {
        const patternTemplates = [
            { elements: ['🔴', '🔵'], sequence: [0, 1, 0, 1, 0, 1] }, // ABABAB
            { elements: ['⭐', '🌙'], sequence: [0, 0, 1, 0, 0, 1] }, // AABAAB
            { elements: ['🐱', '🐶', '🐭'], sequence: [0, 1, 2, 0, 1, 2] }, // ABCABC
            { elements: ['⬆️', '⬇️'], sequence: [0, 0, 1, 1, 0, 0] }, // AABBAA
            { elements: ['🍎', '🍊'], sequence: [0, 1, 1, 0, 1, 1] }, // ABBA BB
            { elements: ['A', 'B', 'C'], sequence: [0, 1, 0, 2, 0, 1] }, // ABACAB
            { elements: ['🚗', '🚲', '🚌'], sequence: [0, 1, 2, 0, 1, 2] }, // ABCABC
            { elements: ['☀️', '☁️', '🌧️'], sequence: [0, 1, 1, 0, 1, 1] }, // ABBA BB
            { elements: ['1', '2'], sequence: [0, 1, 0, 1, 0, 1] }, // ABABAB
            { elements: ['🟥', '🟩', '🟦'], sequence: [0, 1, 2, 0, 1, 2] }  // ABCABC
        ];
        const shuffleArray = (arr) => arr.sort(() => Math.random() - 0.5);
        const template = patternTemplates[i % patternTemplates.length];
        const lengthToShow = 4 + (i % 2);
        const questionPart = template.sequence.slice(0, lengthToShow).map(index => template.elements[index]).join(' ');
        const correctAnswer = template.elements[template.sequence[lengthToShow]];
        const options = new Set([correctAnswer]);
        while (options.size < Math.min(4, template.elements.length)) {
            options.add(template.elements[Math.floor(Math.random() * template.elements.length)]);
        }
        const generalDistractors = ['Z', '⭐', '🐶', '❤️'];
        while (options.size < 4) {
            options.add(generalDistractors[Math.floor(Math.random() * generalDistractors.length)]);
        }
        return {
            question: `Complete the pattern: ${questionPart}, ?`,
            options: shuffleArray(Array.from(options)),
            answer: correctAnswer,
            type: "multiple-choice"
        };
    }),

    'measuring-lines': Array.from({ length: 100 }, (_, i) => {
        const length = i % 15 + 1;
        return {
            question: `Imagine a line that is ${length}cm long. How long is it?`,
            options: [`${length - 1}cm`, `${length}cm`, `${length + 1}cm`, `${length + 2}cm`].sort(() => Math.random() - 0.5),
            answer: `${length}cm`,
            type: "multiple-choice"
        };
    }),

    'mass-temperature': Array.from({ length: 100 }, (_, i) => {
        const num1 = Math.floor(Math.random() * 50) + 1;
        let num2 = Math.floor(Math.random() * 50) + 1;
        while(num1 === num2) { num2 = Math.floor(Math.random() * 50) + 1; }
        return {
            question: `Which is heavier: ${num1}kg or ${num2}kg?`,
            options: [`${num1}kg`, `${num2}kg`, "Same", "Can't tell"],
            answer: `${Math.max(num1, num2)}kg`,
            type: "multiple-choice"
        };
    }),

    'capacity': Array.from({ length: 100 }, (_, i) => {
        const num1 = Math.floor(Math.random() * 1000) + 50;
        let num2 = Math.floor(Math.random() * 1000) + 50;
        while(num1 === num2) { num2 = Math.floor(Math.random() * 1000) + 50; }
        return {
            question: `Which holds more: ${num1}ml or ${num2}ml?`,
            options: [`${num1}ml`, `${num2}ml`, "Same", "Can't tell"],
            answer: `${Math.max(num1, num2)}ml`,
            type: "multiple-choice"
        };
    }),

    'carroll-diagrams': Array.from({ length: 100 }, (_, i) => {
        const items = [{n: "red circle", r:"Red", c:"Circle"}, {n:"blue square", r:"Not Red", c:"Not Circle"}, {n:"red triangle", r:"Red", c:"Not Circle"}, {n:"green circle", r:"Not Red", c:"Circle"}];
        const item = items[i % items.length];
        return {
            question: `In a Carroll diagram with columns 'Red' and 'Not Red', and rows 'Circle' and 'Not Circle', where would you put a ${item.n}?`,
            options: ["Red & Circle", "Red & Not Circle", "Not Red & Circle", "Not Red & Not Circle"],
            answer: `${item.r} & ${item.c}`,
            type: "multiple-choice"
        };
    }),

    'venn-diagrams': Array.from({ length: 100 }, (_, i) => {
        const items = [{n:"red ball", r:"Red", o:"Round"}, {n:"blue car", r:"Not Red", o:"Not Round"}, {n:"red car", r:"Red", o:"Not Round"}, {n:"blue ball", r:"Not Red", o:"Round"}];
        const item = items[i % items.length];
        let answer;
        if(item.r === "Red" && item.o === "Round") answer = "In the middle (Both)";
        else if(item.r === "Red") answer = "Only in the 'Red' circle";
        else if(item.o === "Round") answer = "Only in the 'Round' circle";
        else answer = "Outside both circles";
        return {
            question: `In a Venn diagram showing 'Red things' and 'Round things', where would a ${item.n} go?`,
            options: ["Only in the 'Red' circle", "Only in the 'Round' circle", "In the middle (Both)", "Outside both circles"],
            answer: answer,
            type: "multiple-choice"
        };
    }),

    'pictograms': Array.from({ length: 100 }, (_, i) => {
        const scale = i % 4 + 2; // Key is 2, 3, 4, or 5
        const numSymbols = i % 5 + 1; // 1 to 5 symbols
        const symbol = ['🍎', '⭐', '🚗', '📚'][i % 4];
        return {
            question: `In a pictogram, the key says ${symbol} = ${scale} items. How many items do ${symbol.repeat(numSymbols)} represent?`,
            options: [`${numSymbols}`, `${scale}`, `${scale * numSymbols - 1}`, `${scale * numSymbols}`],
            answer: `${scale * numSymbols}`,
            type: "multiple-choice"
        };
    }),

    'two-digit-addition': Array.from({ length: 100 }, (_, i) => {
        const num1 = Math.floor(Math.random() * 89) + 10;
        const num2 = Math.floor(Math.random() * 89) + 10;
        const answer = num1 + num2;
        return {
            question: `${num1} + ${num2} = ?`,
            options: [`${answer - 10}`, `${answer}`, `${answer + 1}`, `${answer + 10}`].sort(() => Math.random() - 0.5),
            answer: `${answer}`,
            type: "multiple-choice"
        };
    }),

    'two-digit-subtraction': Array.from({ length: 100 }, (_, i) => {
        const num1 = Math.floor(Math.random() * 50) + 40; // 40 to 89
        const num2 = Math.floor(Math.random() * (num1 - 10)); // Ensure positive result
        const answer = num1 - num2;
        return {
            question: `${num1} - ${num2} = ?`,
            options: [`${answer - 1}`, `${answer}`, `${answer + 1}`, `${answer + 2}`].sort(() => Math.random() - 0.5),
            answer: `${answer}`,
            type: "multiple-choice"
        };
    }),

    'connecting-operations': Array.from({ length: 100 }, (_, i) => {
        const num1 = Math.floor(Math.random() * 50) + 5;
        const num2 = Math.floor(Math.random() * 50) + 5;
        const sum = num1 + num2;
        if (i % 2 === 0) {
            return {
                question: `If ${num1} + ${num2} = ${sum}, then what is ${sum} - ${num2}?`,
                options: [`${num1 - 1}`, `${num1}`, `${num1 + 1}`, `${num2}`].sort(() => Math.random() - 0.5),
                answer: `${num1}`,
                type: "multiple-choice"
            };
        } else {
             return {
                question: `If ${num1} + ${num2} = ${sum}, then what is ${sum} - ${num1}?`,
                options: [`${num2 - 1}`, `${num2}`, `${num2 + 1}`, `${num1}`].sort(() => Math.random() - 0.5),
                answer: `${num2}`,
                type: "multiple-choice"
            };
        }
    }),

    'angles-turns': Array.from({ length: 100 }, (_, i) => {
        const questions = [
            { q: "How many right angles are in a full turn?", a: "4", o: ["1", "2", "3", "4"] },
            { q: "A quarter turn is how many right angles?", a: "1", o: ["1", "2", "3", "4"] },
            { q: "A half turn is how many right angles?", a: "2", o: ["1", "2", "3", "4"] },
            { q: "If you face North and make a right angle turn clockwise, where do you face?", a: "East", o: ["North", "South", "East", "West"] },
            { q: "Which is bigger, a right angle or a straight line angle?", a: "A straight line angle", o: ["A right angle", "A straight line angle", "They are equal", "Cannot tell"] },
        ];
        const selected = questions[i % questions.length];
        return {
            question: selected.q,
            options: selected.o.sort(() => Math.random() - 0.5),
            answer: selected.a,
            type: "multiple-choice"
        };
    }),

    'circles': Array.from({ length: 100 }, (_, i) => {
        const questions = [
            { q: "What is the name for the line that goes all the way around a circle?", a: "Circumference", o: ["Diameter", "Radius", "Circumference", "Arc"] },
            { q: "What is the distance from the center to the edge of a circle called?", a: "Radius", o: ["Diameter", "Radius", "Circumference", "Arc"] },
            { q: "What is the line that passes through the center of a circle from edge to edge?", a: "Diameter", o: ["Diameter", "Radius", "Circumference", "Arc"] },
            { q: "Which is longer, the radius or the diameter?", a: "Diameter", o: ["Radius", "Diameter", "They are equal", "Cannot tell"] },
            { q: "How many radiuses make one diameter?", a: "2", o: ["1", "2", "3", "4"] },
        ];
        const selected = questions[i % questions.length];
        return {
            question: selected.q,
            options: selected.o,
            answer: selected.a,
            type: "multiple-choice"
        };
    }),

    'time-calendar': Array.from({ length: 100 }, (_, i) => {
        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        const dayIndex = i % days.length;
        const day = days[dayIndex];
        const nextDay = days[(dayIndex + 1) % days.length];
        return {
            question: `What day comes after ${day}?`,
            options: [days[(dayIndex + 2) % days.length], nextDay, days[(dayIndex + days.length - 1) % days.length], day].sort(() => Math.random() - 0.5),
            answer: nextDay,
            type: "multiple-choice"
        };
    }),

    'symmetry-position': Array.from({ length: 100 }, (_, i) => {
        const questions = [
            { q: "Which direction is opposite to 'up'?", a: "Down", o: ["Left", "Right", "Down", "Forward"] },
            { q: "Which letter is symmetrical: 'A' or 'F'?", a: "A", o: ["A", "F", "Both", "Neither"] },
            { q: "Which direction is opposite to 'left'?", a: "Right", o: ["Up", "Right", "Down", "Backward"] },
            { q: "If you are 'inside' a house, what is the opposite?", a: "Outside", o: ["On top", "Under", "Outside", "Beside"] },
            { q: "Which shape has more lines of symmetry: a square or a rectangle?", a: "Square", o: ["Square", "Rectangle", "Same", "Neither"] },
        ];
        const selected = questions[i % questions.length];
        return {
            question: selected.q,
            options: selected.o,
            answer: selected.a,
            type: "multiple-choice"
        };
    })
};

// Topic information for display
const topicInfo = {
    'numbers-basic': { title: 'Numbers to 100', icon: '🔢', description: 'Learn to count and recognize numbers up to 100' },
    'counting-objects': { title: 'Counting Objects', icon: '🧮', description: 'Count objects up to 100' },
    'comparing-ordering': { title: 'Comparing & Ordering', icon: '⚖️', description: 'Compare and order numbers' },
    'number-words': { title: 'Numbers in Words', icon: '📝', description: 'Learn number words and rounding' },
    'fractions-numbers': { title: 'Fractions of Numbers', icon: '🍰', description: 'Find halves and quarters of numbers' },
    '3d-shapes': { title: '3D Shapes', icon: '🎲', description: 'Learn about cubes, spheres, and more' },
    '2d-shapes': { title: '2D Shapes & Symmetry', icon: '🔺', description: 'Explore flat shapes and symmetry' },
    'fractions-shapes': { title: 'Fractions of Shapes', icon: '🍕', description: 'Find parts of shapes' },
    'angles-turns': { title: 'Angles & Turns', icon: '🔄', description: 'Learn about angles and turning' },
    'circles': { title: 'Circles', icon: '⭕', description: 'Explore circles and their properties' },
    'length': { title: 'Length', icon: '📏', description: 'Measure and compare lengths' },
    'measuring-lines': { title: 'Drawing & Measuring Lines', icon: '📐', description: 'Draw and measure straight lines' },
    'mass-temperature': { title: 'Mass & Temperature', icon: '⚖️', description: 'Learn about weight and temperature' },
    'capacity': { title: 'Capacity', icon: '🥤', description: 'Measure how much containers hold' },
    'carroll-diagrams': { title: 'Carroll Diagrams & Tally Charts', icon: '📋', description: 'Sort data using diagrams and charts' },
    'venn-diagrams': { title: 'Venn Diagrams & Tables', icon: '⭕', description: 'Use Venn diagrams to sort information' },
    'pictograms': { title: 'Pictograms & Block Graphs', icon: '📈', description: 'Read and create picture graphs' },
    'addition': { title: 'Addition', icon: '➕', description: 'Add numbers together' },
    'subtraction': { title: 'Subtraction', icon: '➖', description: 'Take away numbers' },
    'multiplication': { title: 'Multiplication', icon: '✖️', description: 'Times tables and multiplication' },
    'division': { title: 'Division', icon: '➗', description: 'Share and divide numbers' },
    'two-digit-addition': { title: 'Adding 2-Digit Numbers', icon: '🔢', description: 'Add larger numbers' },
    'two-digit-subtraction': { title: 'Subtracting 2-Digit Numbers', icon: '🔢', description: 'Subtract larger numbers' },
    'connecting-operations': { title: 'Connecting Addition & Subtraction', icon: '🔗', description: 'See how addition and subtraction work together' },
    'money': { title: 'Money & Coins', icon: '💰', description: 'Learn about coins and money' },
    'telling-time': { title: 'Telling the Time', icon: '🕐', description: 'Read clocks and tell time' },
    'time-calendar': { title: 'Units of Time & Calendar', icon: '📅', description: 'Days, weeks, months, and years' },
    'patterns-probability': { title: 'Pattern & Probability', icon: '🎨', description: 'Find patterns and predict outcomes' },
    'symmetry-position': { title: 'Symmetry, Position & Movement', icon: '🔄', description: 'Learn about position and movement' }
};