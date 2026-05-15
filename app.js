const noteForm = document.getElementById('note-form');
const masterPasswordInput = document.getElementById('master-password');
const noteTitle = document.getElementById('note-title');
const noteContent = document.getElementById('note-content');
const vaultList = document.getElementById('vault-list');

let vault = localStorage.getItem('crypto-vault') ? JSON.parse(localStorage.getItem('crypto-vault')) : [];

async function getKey(password) {
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
        "raw", enc.encode(password), { name: "PBKDF2" }, false, ["deriveKey"]
    );
    return window.crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: enc.encode("sabit-tuz-degeri"),
            iterations: 100000,
            hash: "SHA-256"
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
    );
}

async function encryptText(text, password) {
    const enc = new TextEncoder();
    const key = await getKey(password);
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await window.crypto.subtle.encrypt(
        { name: "AES-GCM", iv: iv }, key, enc.encode(text)
    );

    return {
        ciphertext: btoa(String.fromCharCode(...new Uint8Array(encrypted))),
        iv: btoa(String.fromCharCode(...iv))
    };
}

async function decryptText(ciphertext, ivBase64, password) {
    try {
        const key = await getKey(password);
        const iv = new Uint8Array(atob(ivBase64).split("").map(c => c.charCodeAt(0)));
        const encryptedData = new Uint8Array(atob(ciphertext).split("").map(c => c.charCodeAt(0)));

        const decrypted = await window.crypto.subtle.decrypt(
            { name: "AES-GCM", iv: iv }, key, encryptedData
        );
        return new TextDecoder().decode(decrypted);
    } catch (err) {
        throw new Error("Hatalı Şifre!");
    }
}

function renderVault() {
    vaultList.innerHTML = vault.length === 0 ? '<p style="color:#64748b;">Kasanız boş.</p>' : '';

    vault.forEach(item => {
        const card = document.createElement('div');
        card.className = 'crypto-card';
        card.id = `card-${item.id}`;
        card.innerHTML = `
            <h4>📌 ${item.title}</h4>
            <p class="data-text">🔒 Şifreli Veri: ${item.encryptedData.ciphertext.substring(0, 20)}...</p>
            <div class="card-actions">
                <button class="btn-decrypt" onclick="handleDecrypt(${item.id})">Şifreyi Çöz</button>
                <button class="btn-delete" onclick="deleteNote(${item.id})">Sil</button>
            </div>
        `;
        vaultList.appendChild(card);
    });
}

noteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const password = masterPasswordInput.value;
    if (!password) { alert("Lütfen önce bir ana şifre belirleyin!"); return; }

    try {
        const encrypted = await encryptText(noteContent.value, password);
        const newNote = {
            id: Date.now(),
            title: noteTitle.value,
            encryptedData: encrypted
        };

        vault.push(newNote);
        localStorage.setItem('crypto-vault', JSON.stringify(vault));
        noteTitle.value = '';
        noteContent.value = '';
        renderVault();
    } catch (error) {
        alert("Şifreleme hatası oluştu.");
    }
});

async function handleDecrypt(id) {
    const password = masterPasswordInput.value;
    if (!password) { alert("Notu çözmek için ana şifrenizi girmelisiniz!"); return; }

    const item = vault.find(n => n.id === id);
    const card = document.getElementById(`card-${id}`);
    const pTag = card.querySelector('.data-text');

    try {
        const decryptedContent = await decryptText(item.encryptedData.ciphertext, item.encryptedData.iv, password);
        pTag.innerHTML = `🔓 <strong>Açık Metin:</strong> ${decryptedContent}`;
        card.classList.add('decrypted');
    } catch (error) {
        alert("Şifre çözme başarısız! Ana şifre yanlış veya veri bozulmuş.");
    }
}

function deleteNote(id) {
    vault = vault.filter(n => n.id !== id);
    localStorage.setItem('crypto-vault', JSON.stringify(vault));
    renderVault();
}

renderVault();