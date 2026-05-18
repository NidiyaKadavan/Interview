// Tab Switching Logic
function switchTab(tabId) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });
    // Remove active class from all tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Handle special tabs that don't have direct content containers yet
    if (tabId === 'hints') {
        showAIHints();
    } else if (tabId === 'submissions') {
        document.getElementById('description').style.display = 'none';
        alert('Submissions tab selected - API Integration Required');
    } else {
        document.getElementById(tabId).style.display = 'block';
    }
    
    // Add active class to clicked tab
    event.currentTarget.classList.add('active');
}

// Ensure description is shown by default
document.getElementById('description').style.display = 'block';

// Monaco Editor Initialization
let editor;
require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.38.0/min/vs' }});
require(['vs/editor/editor.main'], function() {
    editor = monaco.editor.create(document.getElementById('editor-container'), {
        value: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your code here\n        return new int[]{};\n    }\n}`,
        language: 'java',
        theme: 'vs-dark',
        automaticLayout: true,
        fontSize: 14,
        minimap: { enabled: false },
        scrollbar: {
            verticalScrollbarSize: 8,
            horizontalScrollbarSize: 8
        }
    });

    // Handle language change
    document.getElementById('language-select').addEventListener('change', (e) => {
        const lang = e.target.value;
        monaco.editor.setModelLanguage(editor.getModel(), lang);
        
        // Basic starter code templates
        const templates = {
            'java': `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        \n    }\n}`,
            'python': `class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        pass`,
            'javascript': `/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nvar twoSum = function(nums, target) {\n    \n};`,
            'cpp': `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        \n    }\n};`
        };
        
        if (templates[lang]) {
            editor.setValue(templates[lang]);
        }
    });
});

// Resizable Divider Logic
const divider = document.getElementById('drag-divider');
const leftPanel = document.querySelector('.panel-left');
let isDragging = false;

divider.addEventListener('mousedown', function(e) {
    isDragging = true;
    document.body.style.cursor = 'col-resize';
});

document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    const containerOffsetLeft = leftPanel.parentElement.offsetLeft;
    const pointerRelativeXpos = e.clientX - containerOffsetLeft;
    const minWidth = 300;
    
    if (pointerRelativeXpos > minWidth) {
        leftPanel.style.width = (pointerRelativeXpos) + 'px';
    }
});

document.addEventListener('mouseup', function(e) {
    isDragging = false;
    document.body.style.cursor = 'default';
});

// Console Toggle
let consoleOpen = true;
function toggleConsole() {
    const consoleContent = document.getElementById('console-output');
    const icon = document.querySelector('.console-header i');
    
    if (consoleOpen) {
        consoleContent.style.display = 'none';
        document.querySelector('.console-panel').style.height = '40px';
        icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
    } else {
        consoleContent.style.display = 'block';
        document.querySelector('.console-panel').style.height = '250px';
        icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
    }
    consoleOpen = !consoleOpen;
}

// Simulated Judge0 / API execution
function runCode() {
    openConsole();
    const consoleOutput = document.getElementById('console-output');
    consoleOutput.innerHTML = `<div class="loading-pulse"><i class="fa-solid fa-spinner fa-spin"></i> Compiling & Executing code via Judge0...</div>`;
    
    setTimeout(() => {
        consoleOutput.innerHTML = `
            <div style="color: var(--accent-success); margin-bottom: 10px; font-weight: bold;">
                <i class="fa-solid fa-check-circle"></i> Accepted
            </div>
            <div style="margin-bottom: 5px;"><strong>Runtime:</strong> 2ms (Beats 85.2%)</div>
            <div style="margin-bottom: 15px;"><strong>Memory:</strong> 42.1 MB (Beats 62.4%)</div>
            <div>
                <strong>Output:</strong>
                <pre style="background: var(--bg-dark); padding: 10px; border-radius: 4px; margin-top: 5px; color: white;">[0, 1]</pre>
            </div>
        `;
    }, 1500);
}

function openConsole() {
    if (!consoleOpen) toggleConsole();
}

// AI Integration Mocks
function submitCode() {
    runCode();
    // After running, simulate an AI Review popup
    setTimeout(() => {
        const modal = document.getElementById('ai-modal');
        const feedback = document.getElementById('ai-feedback');
        modal.style.display = 'flex';
        
        feedback.innerHTML = `<div class="loading-pulse"><i class="fa-solid fa-robot"></i> AI is analyzing your code complexity...</div>`;
        
        setTimeout(() => {
            feedback.innerHTML = `
                <div style="margin-bottom: 15px;">
                    <span style="background: var(--accent-success); color: white; padding: 3px 8px; border-radius: 4px; font-size: 0.8rem;">Complexity: O(n) Time | O(n) Space</span>
                </div>
                <h4 style="margin-bottom: 10px; color: var(--accent-primary);">Optimization Suggestion:</h4>
                <p>Your current approach using a HashMap is optimal for this problem. You correctly achieve a single-pass O(N) time complexity.</p>
                <br>
                <h4 style="margin-bottom: 10px; color: var(--accent-warning);">Interview Prep Question:</h4>
                <p><em>"What if the input array is already sorted? Can you solve it using O(1) space?"</em></p>
                <button class="btn btn-secondary" style="margin-top: 15px;" onclick="closeModal()">Close</button>
            `;
        }, 2000);
    }, 2000);
}

function showAIHints() {
    const descPanel = document.getElementById('description');
    descPanel.style.display = 'block';
    descPanel.innerHTML = `
        <div style="background: rgba(59, 130, 246, 0.1); border-left: 4px solid var(--accent-primary); padding: 15px; margin-bottom: 15px; border-radius: 4px;">
            <h4><i class="fa-solid fa-lightbulb" style="color: var(--accent-warning);"></i> AI Hint 1</h4>
            <p style="margin-top: 10px;">A brute force solution would check every pair of numbers. This would take O(N^2) time. Can you think of a way to store numbers you've already seen to achieve O(N) time?</p>
        </div>
        <div style="background: rgba(59, 130, 246, 0.1); border-left: 4px solid var(--accent-primary); padding: 15px; border-radius: 4px;">
            <h4><i class="fa-solid fa-lightbulb" style="color: var(--accent-warning);"></i> AI Hint 2</h4>
            <p style="margin-top: 10px;">Try using a Hash Map. As you iterate through the array, for each element <code>x</code>, check if <code>target - x</code> exists in the map.</p>
        </div>
    `;
}

function closeModal() {
    document.getElementById('ai-modal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('ai-modal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
