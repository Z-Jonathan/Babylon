let classData = [];

function scrapeClasses() {
    const table = document.getElementById("isSSS_ShCtSchTable");

    if (!table) {
        throw new Error("Table not found!");
    }

    const rows = [...table.querySelectorAll("tbody tr")].filter(row => row.querySelectorAll("td").length > 0);

    if (rows.length === 0) {
        throw new Error("No rows found in table!");
    }

    classData = rows.map(row => {
        const cells = row.querySelectorAll("td");

        return {
            course: cells[0]?.innerText.trim(),
            instructor: cells[1]?.innerText.trim(),
            location: cells[2]?.innerText.trim(),
            time: cells[3]?.innerText.trim(),
            day: cells[4]?.innerText.trim()
        };
    });

    console.log("Scraped classes:", classData);
    return true;
};

if (document.readyState === 'loading') {
    document.addEventListener("DOMContentLoaded", scrapeClasses);
} else {
    scrapeClasses();
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "GET_CLASSES") {
        console.log("Sending classes:", classData);
        sendResponse(classData);
    }
    return true;
});