// Sample contacts data
let contacts = [
    { id: 1, name: "Contact 1", number: "09** *** ****" },
    { id: 2, name: "Contact 2", number: "09** *** ****" },
    { id: 3, name: "Contact 3", number: "09** *** ****" }
];

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function callContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        showToast(`Calling ${contact.name}...`);
        // In a real app, this would initiate a phone call
    }
}

function sendAlert(id) {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        showToast(`Alert sent to ${contact.name}!`);
    }
}

function editContact(id) {
    // Hide the info view and show edit inputs
    document.getElementById(`info-${id}`).style.display = 'none';
    document.getElementById(`edit-${id}`).style.display = 'flex';
    
    // Toggle buttons
    document.getElementById(`edit-btn-${id}`).style.display = 'none';
    document.getElementById(`save-btn-${id}`).style.display = 'flex';
    document.getElementById(`cancel-btn-${id}`).style.display = 'flex';
}

function saveContact(id) {
    // Get the input values
    const nameInput = document.getElementById(`name-input-${id}`).value.trim();
    const numberInput = document.getElementById(`number-input-${id}`).value.trim();
    
    // Validate inputs
    if (!nameInput || !numberInput) {
        showToast('Name and number cannot be empty!');
        return;
    }
    
    // Update the contact in the array
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        contact.name = nameInput;
        contact.number = numberInput;
        showToast('Contact updated successfully!');
    }
    
    // Re-render to show updated info
    renderContacts();
}

function cancelEdit(id) {
    // Just re-render to reset everything
    renderContacts();
}

function deleteContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        if (confirm(`Are you sure you want to delete ${contact.name}?`)) {
            contacts = contacts.filter(c => c.id !== id);
            renderContacts();
            showToast('Contact deleted!');
        }
    }
}

function renderContacts() {
    const contactsList = document.getElementById('contactsList');
    contactsList.innerHTML = contacts.map(contact => `
        <div class="contact-item">
            <button class="call-button" onclick="callContact(${contact.id})" title="Call contact"></button>
            <div class="contact-info" id="info-${contact.id}">
                <div class="contact-name">${contact.name}</div>
                <div class="contact-number">${contact.number}</div>
            </div>
            <div class="contact-edit" id="edit-${contact.id}" style="display: none;">
                <input type="text" class="edit-input" id="name-input-${contact.id}" value="${contact.name}" placeholder="Name">
                <input type="text" class="edit-input" id="number-input-${contact.id}" value="${contact.number}" placeholder="Number">
            </div>
            <div class="contact-actions">
                <button class="action-btn edit-btn" id="edit-btn-${contact.id}" onclick="editContact(${contact.id})" title="Edit contact">✏️</button>
                <button class="action-btn save-btn" id="save-btn-${contact.id}" onclick="saveContact(${contact.id})" style="display: none;" title="Save changes">💾</button>
                <button class="action-btn cancel-btn" id="cancel-btn-${contact.id}" onclick="cancelEdit(${contact.id})" style="display: none;" title="Cancel editing">❌</button>
                <button class="action-btn delete-btn" onclick="deleteContact(${contact.id})" title="Delete contact">🗑️</button>
            </div>
            <button class="send-alert-btn" onclick="sendAlert(${contact.id})">send alert</button>
        </div>
    `).join('');
}

function addMoreContacts() {
    // Generate a unique ID
    const newId = contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1;
    
    contacts.push({
        id: newId,
        name: `Contact ${newId}`,
        number: "09** *** ****"
    });
    renderContacts();
    showToast('New contact added! Click edit to update details.');
}

// Event listeners
document.getElementById('addMoreBtn').addEventListener('click', addMoreContacts);

// Initial render
renderContacts();