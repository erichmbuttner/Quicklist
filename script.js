document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('new-item-input');
    const addButton = document.getElementById('add-item-btn');
    const list = document.getElementById('shopping-list');
    const notification = document.getElementById('notification');
    const closeNotificationBtn = notification.querySelector('.close-notification');

    // Load items from localStorage (optional but good UX)
    // For now, we'll start empty as per request implied "create from scratch"

    function createListItem(text) {
        const li = document.createElement('li');
        li.className = 'list-item';

        const id = 'item-' + Date.now();

        li.innerHTML = `
            <div class="checkbox-wrapper">
                <input type="checkbox" id="${id}">
                <label for="${id}" class="custom-checkbox">
                    <i class="ph-bold ph-check"></i>
                </label>
            </div>
            <span class="item-name">${text}</span>
            <button class="delete-btn" aria-label="Remover item">
                <i class="ph ph-trash"></i>
            </button>
        `;

        // Delete functionality
        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => {
            li.classList.add('removing');
            li.addEventListener('animationend', () => {
                li.remove();
                showNotification();
            });
        });

        return li;
    }

    function addItem() {
        const text = input.value.trim();
        if (text) {
            const newItem = createListItem(text);
            list.appendChild(newItem);
            input.value = '';
            input.focus();
        }
    }

    function showNotification() {
        notification.classList.remove('hidden');

        // Auto hide after 3 seconds
        setTimeout(() => {
            hideNotification();
        }, 3000);
    }

    function hideNotification() {
        notification.classList.add('hidden');
    }

    // Event Listeners
    addButton.addEventListener('click', addItem);

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addItem();
        }
    });

    closeNotificationBtn.addEventListener('click', hideNotification);
});
