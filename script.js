document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const searchForm = document.getElementById('search-form');
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeModal = document.getElementById('close-modal');
    const storesList = document.getElementById('stores-list');
    const addStoreForm = document.getElementById('add-store-form');
    
    // Core logic: Dynamic stores
    const defaultStores = [
        { id: 'zepto', name: 'Zepto', urlTemplate: 'https://www.zepto.com/search?query={query}' },
        { id: 'blinkit', name: 'Blinkit', urlTemplate: 'https://blinkit.com/s/?q={query}' },
        { id: 'bigbasket', name: 'BigBasket', urlTemplate: 'https://www.bigbasket.com/ps/?q={query}' },
        { id: 'instamart', name: 'Swiggy Instamart', urlTemplate: 'https://www.swiggy.com/instamart/search?custom_back=true&query={query}' },
        { id: 'amazon-now', name: 'Amazon Now', urlTemplate: 'https://www.amazon.in/tez/browse/search?qcbrand=qqfsWw9RkO&searchKeyword={query}' },
        { id: 'flipkart-minutes', name: 'Flipkart Minutes', urlTemplate: 'https://www.flipkart.com/search?q={query}&otracker=search&otracker1=search&marketplace=HYPERLOCAL&as-show=on&as=off&pageUID=1774264101219' }
    ];

    let stores = [];

    const initStores = () => {
        const stored = localStorage.getItem('grocery_stores');
        if (stored) {
            stores = JSON.parse(stored);
        } else {
            stores = [...defaultStores];
            localStorage.setItem('grocery_stores', JSON.stringify(stores));
        }
        renderStores();
    };

    const saveStores = () => {
        localStorage.setItem('grocery_stores', JSON.stringify(stores));
        renderStores();
    };

    const renderStores = () => {
        storesList.innerHTML = '';
        if (stores.length === 0) {
            storesList.innerHTML = '<li style="justify-content:center; color:#94a3b8;">No active stores configured.</li>';
            return;
        }

        stores.forEach(store => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="store-info">
                    <strong>${store.name}</strong>
                    <span>${store.urlTemplate}</span>
                </div>
                <button class="delete-btn" data-id="${store.id}" title="Remove Store">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
            `;
            storesList.appendChild(li);
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idToRemove = e.currentTarget.getAttribute('data-id');
                stores = stores.filter(s => s.id !== idToRemove);
                saveStores();
            });
        });
    };

    // Modal behavior
    settingsBtn.addEventListener('click', () => settingsModal.classList.add('active'));
    closeModal.addEventListener('click', () => settingsModal.classList.remove('active'));
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) settingsModal.classList.remove('active');
    });

    // Form logic
    addStoreForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('store-name');
        const urlInput = document.getElementById('store-url');
        
        const name = nameInput.value.trim();
        const urlTemplate = urlInput.value.trim();
        
        if (name && urlTemplate.includes('{query}')) {
            const id = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
            stores.push({ id, name, urlTemplate });
            saveStores();
            addStoreForm.reset();
        } else {
            alert('Invalid input! Make sure the Search URL contains exactly "{query}" where the product term goes.');
        }
    });

    const isExtension = typeof chrome !== 'undefined' && chrome.tabs;

    // Search action
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (!query) return;

        if (stores.length === 0) {
            alert('No stores configured! Please add a store in settings.');
            return;
        }

        // Add a stunning blast animation class directly to the button
        const btn = document.getElementById('search-all-btn');
        btn.classList.add('blast-anim');
        setTimeout(() => btn.classList.remove('blast-anim'), 500);

        if (!isExtension) {
            // Fallback for non-extension browser use
            stores.forEach(store => {
                const finalUrl = store.urlTemplate.replace('{query}', encodeURIComponent(query));
                window.open(finalUrl, `grocery_tab_${store.id}`);
            });
            searchInput.blur();
            return;
        }

        // Live Chrome Extension Tab Launcher - flawlessly preserves existing tabs!
        stores.forEach(store => {
            const finalUrl = store.urlTemplate.replace('{query}', encodeURIComponent(query));
            const storeDomain = new URL(store.urlTemplate).hostname.replace('www.', '');
            
            chrome.tabs.query({}, (tabs) => {
                const existingTab = tabs.find(t => t.url && t.url.includes(storeDomain));
                if (existingTab) {
                    chrome.tabs.update(existingTab.id, { url: finalUrl, active: false });
                } else {
                    chrome.tabs.create({ url: finalUrl, active: false });
                }
            });
        });

        // Hide mobile keyboard
        searchInput.blur();
    });

    // Boot execution
    initStores();
});
