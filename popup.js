document.getElementById("import").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    try {
        // Inject the content script first
        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ['content.js']
        });

        // Small delay to let it initialize
        setTimeout(() => {
            chrome.tabs.sendMessage(tab.id, { type: "GET_CLASSES" }, (classes) => {
                if (chrome.runtime.lastError) {
                    console.error("Error:", chrome.runtime.lastError.message);
                    document.getElementById("status").innerText = "Error: Could not find class table.";
                    return;
                }
                console.log("Classes ready for Google Calendar:", classes);
                document.getElementById("status").innerText = `Found ${classes?.length || 0} classes!`;
            });
        }, 100);
    } catch (error) {
        console.error("Failed to inject script:", error);
        document.getElementById("status").innerText = "Error: " + error.message;
    }
});