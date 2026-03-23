chrome.action.onClicked.addListener(() => {
    // Dynamically pop open our main dashboard UI inside a proper extension protocol tab.
    chrome.tabs.create({ url: chrome.runtime.getURL("index.html") });
});
