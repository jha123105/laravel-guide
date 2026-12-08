// --- THEME LOGIC ---
const themeToggleBtn = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check saved theme (Defaults to dark now)
const savedTheme = localStorage.getItem('laravel_theme') || 'dark';

// Apply initial theme
if (savedTheme === 'dark') {
    htmlElement.setAttribute('data-bs-theme', 'dark');
    themeToggleBtn.innerHTML = '<i class="bi bi-sun-fill"></i> Light Mode';
} else {
    htmlElement.setAttribute('data-bs-theme', 'light');
    themeToggleBtn.innerHTML = '<i class="bi bi-moon-fill"></i> Dark Mode';
}

function toggleTheme() {
    if (htmlElement.getAttribute('data-bs-theme') === 'dark') {
        htmlElement.setAttribute('data-bs-theme', 'light');
        localStorage.setItem('laravel_theme', 'light');
        themeToggleBtn.innerHTML = '<i class="bi bi-moon-fill"></i> Dark Mode';
    } else {
        htmlElement.setAttribute('data-bs-theme', 'dark');
        localStorage.setItem('laravel_theme', 'dark');
        themeToggleBtn.innerHTML = '<i class="bi bi-sun-fill"></i> Light Mode';
    }
}

// --- CHECKLIST LOGIC ---
const checkboxes = document.querySelectorAll('.step-checkbox');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const totalSteps = checkboxes.length;

// Initialize checkboxes from LocalStorage
checkboxes.forEach((cb, index) => {
    const isChecked = localStorage.getItem(`laravel_step_${index}`) === 'true';
    if (isChecked) {
        cb.checked = true;
        cb.closest('.step-card').classList.add('completed');
    }

    cb.addEventListener('change', () => {
        localStorage.setItem(`laravel_step_${index}`, cb.checked);
        
        if (cb.checked) {
            cb.closest('.step-card').classList.add('completed');
        } else {
            cb.closest('.step-card').classList.remove('completed');
        }
        updateProgress();
    });
});

// Clicking the label text should check the box
document.querySelectorAll('.step-card label').forEach(label => {
    label.addEventListener('click', (e) => {
        e.preventDefault();
        const checkbox = label.closest('.card-body').querySelector('.step-checkbox');
        checkbox.checked = !checkbox.checked;
        const event = new Event('change');
        checkbox.dispatchEvent(event);
    });
});

function updateProgress() {
    const checkedCount = document.querySelectorAll('.step-checkbox:checked').length;
    const percentage = (checkedCount / totalSteps) * 100;
    
    progressBar.style.width = `${percentage}%`;
    progressText.innerText = `${checkedCount} / ${totalSteps} Steps`;
}

function resetProgress() {
    if (confirm("Are you sure you want to reset your progress? This cannot be undone.")) {
        checkboxes.forEach((cb, index) => {
            localStorage.removeItem(`laravel_step_${index}`);
        });
        location.reload();
    }
}

// --- COPY CODE LOGIC ---
function copyCode(button) {
    const pre = button.nextElementSibling;
    const code = pre.querySelector('code');
    const text = code.innerText;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalHTML = button.innerHTML;
        button.innerHTML = '<i class="bi bi-check2"></i> Copied!';
        button.style.background = '#198754'; // Success green
        button.style.borderColor = '#198754';
        
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.style.background = '';
            button.style.borderColor = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
        button.innerText = 'Error';
    });
}

// Initialize progress on load
updateProgress();
