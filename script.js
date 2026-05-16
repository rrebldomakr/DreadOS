const texter = document.getElementById('texter');
const history = document.getElementById('history');

// Keep input focused even if user clicks elsewhere on screen
document.addEventListener('click', () => texter.focus());

texter.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const input = texter.value.trim();
        const command = input.toLowerCase();

        // 1. Display the entered command in history
        addLine(`guest@dread_os:~# ${input}`, "command-highlight");

        // 2. Clear input line instantly
        texter.value = '';

        // 3. Process commands (The Brains)
        switch(command) {
            case 'help':
                addLine("Available Protocols:", "green");
                addLine("  about      - Reveal developer bio matrix.");
                addLine("  projects   - Output index of classified projects.");
                addLine("  clear      - Wipe terminal display buffer.");
                addLine("  scare      - Execute system diagnostic stress test.");
                break;
            case 'about':
                addLine("SUBJECT: Olwethu | Computer Science Student");
                addLine("SPECIALIZATION: Full-Stack Engineering & App Defenses.");
                addLine("STATUS: Actively hunting for 2026 junior / internship slots.");
                break;
            case 'projects':
                addLine("CLASSIFIED FILES RETRIEVED:", "red");
                addLine("  -> LEKKER_EXCHANGE : C2C Trading Engine");
                addLine("  -> APK_REVERSE     : Auth Bypass Security Lab");
                break;
            case 'clear':
                history.innerHTML = '';
                break;
            case 'scare':
                addLine("FATAL EXCEPTION: SYSTEM COMPROMISED.", "red");
                document.body.style.backgroundColor = "#ff3333";
                setTimeout(() => {
                    document.body.style.backgroundColor = "#020202";
                    addLine("System self-stabilized.", "green");
                }, 400);
                break;
            case '':
                break;
            default:
                addLine(`SYSTEM ERROR: Protocol '${input}' unrecognized. Type 'help'.`, "red");
        }

        // Auto scroll to the absolute bottom
        history.scrollTop = history.scrollHeight;
    }
});

// Helper function to dynamically add output nodes
function addLine(text, styleClass = "") {
    const div = document.createElement('div');
    div.className = `line ${styleClass}`;
    div.textContent = text;
    history.appendChild(div);
}