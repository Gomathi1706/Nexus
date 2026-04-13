/**
 * File: responses.js
 * Component: Bot Intelligence Engine 
 */

// Memory object to prevent consecutive repeated responses for the same topic
const sessionMemory = {};

/**
 * Returns a structurally unique random response, avoiding immediate consecutive duplicates.
 * @param {string} intentKey - Category name to track in memory
 * @param {Array} repliesArray - List of possible string responses
 */
function getUniqueVariation(intentKey, repliesArray) {
    if (repliesArray.length <= 1) return repliesArray[0];

    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * repliesArray.length);
    } while (sessionMemory[intentKey] === randomIndex); // Reroll if we just showed this

    sessionMemory[intentKey] = randomIndex;
    return repliesArray[randomIndex];
}

function getTimeGreeting() {
    const hour = new Date().getHours();
    if (hour < 5) return "Working late? Good night";
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
}

const BOT_RESPONSES = {
    // -------------------------------------------------------------
    // Initial State / Onboarding
    // -------------------------------------------------------------
    onboarding: () => {
        return `Hello! 👋 I am <strong>Nexus</strong>, your virtual assistant.<br><br>
                I can help you prepare for exams, discover productivity methods, share motivation quotes, or even tell a joke!<br>
                What would you like to discuss today?
                <div class="suggestion-container">
                    <button class="chip" data-query="study tips">✏️ Study Tips</button>
                    <button class="chip" data-query="motivation quotes">🌟 Motivation</button>
                    <button class="chip" data-query="resume submission tonight">⏱️ Urgent Task</button>
                    <button class="chip" data-query="productivity">⚡ Productivity</button>
                </div>`;
    },

    intents: {
        hello: () => {
            const replies = [
                `${getTimeGreeting()}! ☀️ Let's have a great day. What's on your mind?`,
                `Hi there! 👋 How can I assist you right now?`,
                `Hello! Ready to conquer your tasks today? 🚀`
            ];
            return getUniqueVariation('hello', replies);
        },
        
        motivation: () => {
            const replies = [
                "<strong>Motivation:</strong><br><br><em>'It always seems impossible until it is done.'</em> - Nelson Mandela 🚀",
                "<strong>Motivation:</strong><br><br><em>'You don't have to be great to start, but you have to start to be great.'</em> - Zig Ziglar ✨",
                "<strong>Motivation:</strong><br><br><em>'The secret of getting ahead is getting started.'</em> - Mark Twain 🔥",
                "<strong>Motivation:</strong><br><br><em>'Don't watch the clock; do what it does. Keep going.'</em> - Sam Levenson ⏳",
                "<strong>Motivation:</strong><br><br><em>'A year from now you may wish you had started today.'</em> - Karen Lamb 🌱"
            ];
            return getUniqueVariation('motivation', replies);
        },

        exam: () => {
            const replies = [
                "<strong>Exams can be stressful, but you've got this!</strong> 📚<br>Practice active recall instead of passive reading. Testing yourself is the best way to retain information.",
                "<strong>Exam Prep Strategy:</strong> 📝<br>Try teaching the concepts you're studying to an imaginary audience. If you can explain it simply, you understand it!",
                "<strong>Test Anxiety?</strong> 🧘<br>Take deep breaths. Break your study material into very small, manageable chunks instead of cramming the night before."
            ];
            return getUniqueVariation('exam', replies);
        },
        
        study: () => {
            const replies = [
                "<strong>Effective Study Techniques:</strong> 💡<br>I highly recommend the <em>Pomodoro Technique</em>:<br>⏳ 25 minutes of intense focused work<br>☕ 5-minute restorative break.",
                "<strong>Space it out!</strong> 🧠<br>Did you know giving your brain a few days to rest between studying the same topic (Spaced Repetition) is scientifically proven to boost memory?",
                "<strong>Environment Control:</strong> 🎧<br>Make sure your phone is out of sight. A clean desk with zero distractions means a much clearer, focused mind!"
            ];
            return getUniqueVariation('study', replies);
        },
        
        meeting: () => {
            const replies = [
                "<strong>Productive Meetings:</strong> 🤝<br>Before hosting, always set a clear agenda ahead of time and send prior documentation so people arrive informed.",
                "<strong>Meeting Etiquette:</strong> 📊<br>Keep meetings as concise as possible! At the end, ensure someone is assigned to summarize actionable items and send them out."
            ];
            return getUniqueVariation('meeting', replies);
        },
        
        sleep: () => {
            const replies = [
                "<strong>Sleep Hygiene:</strong> 😴<br>Aim for your full 7-9 hours. Sleep is the ultimate foundation for cognitive function and memory consolidation.",
                "<strong>Better Rest:</strong> 🌙<br>Try avoiding screens (blue light) an hour before hitting the pillow to naturally increase your melatonin production."
            ];
            return getUniqueVariation('sleep', replies);
        },
        
        tired: () => {
            const replies = [
                "<strong>Experiencing burnout?</strong> 🔋<br>You absolutely must listen to your body. Step outside for fresh air, stretch your legs, and drink a full glass of water.",
                "<strong>Feeling Exhausted?</strong> 🥱<br>If you've been working continuously, consider a strict 20-minute power nap to reset your mental baseline without entering deep sleep."
            ];
            return getUniqueVariation('tired', replies);
        },
        
        productivity: () => {
            const replies = [
                `<strong>Productivity Frameworks:</strong> ⚡<br>Rank your tasks using the <em>Eisenhower Matrix</em>: <br>
                 1. Urgent/Important (Do now)<br>
                 2. Important/Not Urgent (Schedule)<br>
                 3. Urgent/Not Important (Delegate)`,
                "<strong>Flow State:</strong> 🚀<br>Pick your most daunting task and tackle it first thing in the morning when your willpower is highest (Eat the Frog!)."
            ];
            return getUniqueVariation('productivity', replies);
        },
        
        tasks: () => {
            const replies = [
                "🚨 <strong>You have an important deadline!</strong><br>Focus on completing your submission now. Break it into steps and finish before tonight.",
                "🚨 <strong>Action Required: Deadline Approaching!</strong><br>1. Eliminate all distractions immediately.<br>2. Break the remaining work into 30-minute milestones.<br>3. Focus strictly on completion first, polish later.",
                "<strong>Task Strategy:</strong> 🚀<br>Impending deadlines can be stressful. Write down exactly what needs to be delivered, tackle the hardest 20% first (Eat the Frog), and ignore everything else until it is fully submitted."
            ];
            return getUniqueVariation('tasks', replies);
        },
                            
        weather: () => {
            const replies = [
                `<strong>Weather Outlook:</strong> ⛅<br>While I am an offline local assistant without live data forecasting, a good rule of thumb is: if the sky looks grey, take an umbrella! ☂️`,
                `<strong>Weather Outlook:</strong> ☀️<br>I can't predict the weather, but I can predict it's a great day to be productive!`
            ];
            return getUniqueVariation('weather', replies);
        },
                        
        joke: () => {
            const jokes = [
                "Why do programmers prefer dark mode? 🦇<br>Because light attracts bugs!",
                "There are 10 types of people in the world.<br>Those who understand binary, and those who don't! 💻",
                "Why did the developer go broke?<br>Because he used up all his cache! 💵",
                "Why do Java developers wear glasses? 👓<br>Because they can't C#!"
            ];
            return getUniqueVariation('joke', jokes);
        },
        
        about: () => `<strong>About Nexus:</strong> 🤖<br><br>
                      I am a demonstration AI Assistant crafted to be a clean, extensible internship project featuring vanilla JS modular logic and sleek Glassmorphic UI mechanics.`
    },

    default: () => {
        const fallbacks = [
            `I'm your smart productivity assistant! ⚡<br>How can I help you right now? I can assist with <strong>deadlines</strong>, <strong>study techniques</strong>, or provide <strong>motivation quotes</strong>.`,
            `Ready to tackle your day? 🧠<br>Let me know if you have an upcoming <strong>submission</strong>, need help planning a <strong>meeting</strong>, or just need to improve your <strong>productivity</strong>.`,
            `I'm here to help you get things done! 📝<br>Ask me about your <strong>urgent tasks</strong>, <strong>exams</strong>, or how to maintain good <strong>sleep hygiene</strong>.`
        ];
        
        const fallbackMsg = getUniqueVariation('defaultFallback', fallbacks);
        
        return `${fallbackMsg}
               <div class="suggestion-container">
                    <button class="chip" data-query="resume submission tonight">⏱️ Urgent Task</button>
                    <button class="chip" data-query="study tips">✏️ Study</button>
                    <button class="chip" data-query="motivation">🌟 Motivation</button>
               </div>`;
    }
};

/**
 * Main inference API to route human queries to the correct response generator.
 */
function getBotResponse(userText) {
    const rawText = userText.toLowerCase().trim();

    // Intent definitions ranked by their baseline strict priority structure
    // Global regex /g is used to count total matched keyword frequencies to determine 'Relevance Scoring'
    const intentDefinitions = [
        { name: 'exam', pattern: /\b(exam|exams|test|tests|quiz|finals)\b/g },
        { name: 'study', pattern: /\b(study|studying|learn|learning|homework)\b/g },
        { name: 'motivation', pattern: /\b(motivation|unmotivated|lazy|quote|quotes|inspire|inspiring)\b/g },
        { name: 'meeting', pattern: /\b(meeting|meetings|agenda|conference)\b/g },
        { name: 'sleep', pattern: /\b(sleep|insomnia|bed|sleeping)\b/g },
        { name: 'productivity', pattern: /\b(productivity|focus|productive)\b/g },
        { name: 'weather', pattern: /\b(weather|rain|sunny|temperature)\b/g },
        { name: 'joke', pattern: /\b(joke|funny|laugh|humor)\b/g },
        { name: 'about', pattern: /\b(about|who|version|creator)\b/g },
        { name: 'tasks', pattern: /\b(submission|submit|deadline|due|tonight|tomorrow|today|urgent|assignment|project|task|resume)\b/g },
        { name: 'tired', pattern: /\b(tired|exhausted|fatigue|burnout)\b/g },
        { name: 'hello', pattern: /\b(hello|hi|hey|greetings|morning|afternoon|evening|wassup)\b/g }
    ];

    let bestIntent = null;
    let highestScore = 0;

    for (const intent of intentDefinitions) {
        const matchArray = rawText.match(intent.pattern);
        const currentScore = matchArray ? matchArray.length : 0;

        // If an intent has strictly MORE keyword matches than the previous best, it overrides.
        // If there is a tie, the intent declared higher up natively secures priority fallback!
        if (currentScore > highestScore) {
            highestScore = currentScore;
            bestIntent = intent.name;
        }
    }

    // Resolve the winning intent logic securely, otherwise Fallback to default
    if (bestIntent && BOT_RESPONSES.intents[bestIntent]) {
        return BOT_RESPONSES.intents[bestIntent]();
    }

    return BOT_RESPONSES.default();
}
