document.addEventListener('DOMContentLoaded', () => {
    
    // --- Scroll Header Effect ---
    const header = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Chatbot Logic (Mock Vertex AI) ---
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');

    let isChatOpen = false;

    chatToggle.addEventListener('click', () => {
        isChatOpen = !isChatOpen;
        if (isChatOpen) {
            chatWindow.classList.add('active');
            chatToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        } else {
            chatWindow.classList.remove('active');
            chatToggle.innerHTML = '<i class="fa-solid fa-message"></i>';
        }
    });

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.classList.add('message', sender);
        div.textContent = text;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    async function handleChat() {
        const text = chatInput.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        chatInput.value = '';

        // Simulate Vertex AI Latency
        const loadingDiv = document.createElement('div');
        loadingDiv.classList.add('message', 'bot');
        loadingDiv.textContent = '...';
        chatMessages.appendChild(loadingDiv);

        setTimeout(() => {
            chatMessages.removeChild(loadingDiv);
            // Mock Responses based on keywords
            let response = "I can help you with that. According to the Framework, you should start by defining your AI Council.";
            
            if (text.toLowerCase().includes('council')) {
                response = "The AI Council should include Executive Leadership, HR, Security, and Business Leaders. Its goal is to define the Responsible AI Standard.";
            } else if (text.toLowerCase().includes('scenario')) {
                response = "A 'Gold Standard' scenario requires 7 steps: Target Audience, Focus Area, Challenge, Behavioural Shift, Prompt Design, Benefits, and Strategic Priority.";
            } else if (text.toLowerCase().includes('champion')) {
                response = "Champions are your early adopters. They provide peer-to-peer coaching, which is often more effective than formal training.";
            }

            addMessage(response, 'bot');
        }, 1500);
    }

    chatSend.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });

    // --- Scenario Generator Logic (Mock GenAI Stream) ---
    const scenarioForm = document.getElementById('scenarioForm');
    const outputText = document.getElementById('outputText');

    scenarioForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const role = document.getElementById('roleInput').value;
        const challenge = document.getElementById('challengeInput').value;

        outputText.innerHTML = ''; // Clear previous
        
        // The "Generated" Content
        const generatedContent = `
> GENERATING SCENARIO BLUEPRINT...
> ANALYSING ROLE: ${role.toUpperCase()}
> MAPPING TO MOCA FRAMEWORK...

## 1. THE BEHAVIOURAL SHIFT
**STOP:** Manually drafting emails from memory or scattered notes.
**START:** Using Copilot to synthesise meeting transcripts into structured follow-ups.

## 2. THE GOLD STANDARD PROMPT
"Act as an expert ${role}. Review the attached meeting transcript. Draft a follow-up email to the client that:
1. Summarises the 3 key decisions made.
2. Lists action items with owners.
3. Maintains a professional, consultative tone."

## 3. EXPECTED ROI
- **Time Saved:** 30-45 minutes per meeting.
- **Quality:** 100% accuracy on action items (vs. 80% manual).
- **Strategic Value:** Increases client face-time by reducing admin burden.

> STATUS: READY FOR PILOT
        `;

        // Typewriter Effect
        let i = 0;
        const speed = 30; // ms per char

        function typeWriter() {
            if (i < generatedContent.length) {
                const char = generatedContent.charAt(i);
                if (char === '\n') {
                    outputText.innerHTML += '<br>';
                } else {
                    outputText.innerHTML += char;
                }
                i++;
                setTimeout(typeWriter, speed);
            }
        }

        typeWriter();
    });

});
