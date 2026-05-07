document.addEventListener('DOMContentLoaded', () => {


    const shiftBtn = document.getElementById('mood-shifter');
  
    const emotionalStates = [
        { mood: 'Midnight', color: '#020617' },   // Default
        { mood: 'Happy', color: '#4d3d00' },      // Deep Gold/Yellow
        { mood: 'Sad', color: '#001a33' },        // Deep Ocean Blue
        { mood: 'Chill', color: '#00261a' },      // Forest Green
        { mood: 'Angry', color: '#330000' },      // Crimson Black
        { mood: 'Excited', color: '#1a0033' },    // Royal Purple
        { mood: 'Surprised', color: '#331a00' }   // Burnt Orange
    ];
    
    let stateIndex = 0;

    shiftBtn.addEventListener('click', () => {
        stateIndex = (stateIndex + 1) % emotionalStates.length;
        const currentState = emotionalStates[stateIndex];
        
   
        document.body.style.backgroundColor = currentState.color;
        

        const orb = document.querySelector('.glow-orb');
        if (orb) {
            orb.style.background = currentState.color === '#020617' ? '#6366f1' : currentState.color;
            orb.style.opacity = '0.5';
        }

        console.log(`Vibe Fixed: Currently in ${currentState.mood} state.`);
    });

  
    const moodForm = document.getElementById('mood-form');
    const successMsg = document.getElementById('form-success');

    moodForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const inputs = moodForm.querySelectorAll('.glass-input');

        inputs.forEach(input => {
            if (!input.checkValidity()) {
                input.style.borderColor = '#ef4444';
                valid = false;
            } else {
                input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            }
        });

        if (valid) {
            moodForm.classList.add('d-none');
            successMsg.classList.remove('d-none');
            setTimeout(() => {
                moodForm.reset();
                moodForm.classList.remove('d-none');
                successMsg.classList.add('d-none');
            }, 4000);
        }
    });


    async function loadCommunityLogs() {
        const container = document.getElementById('api-container');
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
            const data = await response.json();
            container.innerHTML = ''; 
            data.forEach(item => {
                const log = document.createElement('div');
                log.className = 'col-md-4';
                log.innerHTML = `
                    <div class="card p-3 h-100 glass-card text-start">
                        <small class="text-info fw-bold mb-1">User_Node_0${item.id}</small>
                        <p class="small opacity-75 mb-0">"${item.body.slice(0, 80)}..."</p>
                    </div>`;
                container.appendChild(log);
            });
        } catch (error) {
            container.innerHTML = '<p class="text-danger">Sync failed.</p>';
        }
    }
    loadCommunityLogs();
});