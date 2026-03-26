document.getElementById("convert").addEventListener("click", async() => {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    chrome.scripting.executeScript({
        target: {tabId: tab.id},
        files: ["content.js"]
    })
    chrome.scripting.insertCSS({
        target: {tabId: tab.id},
        files: ["content.css"]
    })
})