// Initialize Vapi SDK from global UMD bundle
const vapi = new window.Vapi('58b62e73-5829-4b9c-8ed2-b65642585541');

// Target Assistant ID
const ASSISTANT_ID = 'b8e9fc6d-cbb8-4cc8-87b1-c5a6bb8e334c';

// DOM Elements
const callBtn = document.getElementById('call-btn');
const hangupBtn = document.getElementById('hangup-btn');
const callStatus = document.getElementById('call-status');
const assistantCard = document.querySelector('.assistant-card');

// Helper functions to toggle UI state
function setCallActiveUI(isActive) {
    if (isActive) {
        callBtn.classList.add('hidden');
        hangupBtn.classList.remove('hidden');
        assistantCard.classList.add('active');
    } else {
        callBtn.classList.remove('hidden');
        hangupBtn.classList.add('hidden');
        assistantCard.classList.remove('active');
    }
}

// Call Assistant Event
callBtn.addEventListener('click', () => {
    callStatus.textContent = 'Connecting...';
    
    // Start Vapi Call
    vapi.start(ASSISTANT_ID);
    
    // Optimistically toggle buttons & animation state
    setCallActiveUI(true);
});

// End Call Event
hangupBtn.addEventListener('click', () => {
    callStatus.textContent = 'Disconnecting...';
    
    // Stop Vapi Call
    vapi.stop();
});

// Vapi Event Listeners
vapi.on('call-start', () => {
    callStatus.textContent = 'Connected & Listening...';
    setCallActiveUI(true);
});

vapi.on('call-end', () => {
    callStatus.textContent = 'Call Ended';
    setCallActiveUI(false);
    
    // Reset status text to default after a brief delay
    setTimeout(() => {
        if (!assistantCard.classList.contains('active')) {
            callStatus.textContent = 'Ready to assist you';
        }
    }, 3000);
});

vapi.on('error', (error) => {
    console.error('Vapi Error:', error);
    callStatus.textContent = 'Error occurred';
    setCallActiveUI(false);
});
