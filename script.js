// PASTE YOUR PUBLISHED GOOGLE SHEET CSV LINK HERE
const googleSheetCsvUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ_4hLMSpLx0ffJIKHkcWNCRQxJ51DutKW-yUZEVZEJMpLeLhYOw6qWAe17Xlp63oyFQP8Wu9F5uhde/pub?gid=546386295&single=true&output=csv';

const container = document.getElementById('tips-container');
const sortSelect = document.getElementById('sort-select');
let allTips = []; 

// Fetch and load the data
Papa.parse(googleSheetCsvUrl, {
    download: true,
    header: true,
    complete: function(results) {
        // Loop through every row and keep only the approved ones
        results.data.forEach(row => {
            if (row.Approved && row.Approved.trim().toLowerCase() === 'yes') {
                allTips.push(row);
            }
        });

        // Initial render (defaults to Newest First)
        renderTips('newest');
    }
});

// Listen for changes on the dropdown
sortSelect.addEventListener('change', (e) => {
    renderTips(e.target.value);
});

// The function that draws the cards on the screen
function renderTips(sortType) {
    container.innerHTML = ''; // Clear existing cards

    if (allTips.length === 0) {
        container.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">No tips have been approved yet. Check back soon!</p>';
        return;
    }

    // Sort the array based on the dropdown selection
    let sortedTips = [...allTips]; 
    
    if (sortType === 'recipe') {
        sortedTips.sort((a, b) => {
            let recipeA = (a['Recipe Name'] || '').toLowerCase();
            let recipeB = (b['Recipe Name'] || '').toLowerCase();
            return recipeA.localeCompare(recipeB);
        });
    } else {
        // Sort by Newest First (reverse the order they were submitted)
        sortedTips.reverse(); 
    }

    // Create the cards
    sortedTips.forEach(row => {
        const card = document.createElement('div');
        card.className = 'tip-card';

        let html = `
            <h3>${row['Recipe Name'] || 'General Tip'}</h3>
            <p class="author">Shared by: ${row['Name'] || 'Anonymous'}</p>
            <p>${row['Your Tip or Memory'] || ''}</p>
        `;

        // Check for the photo link
        if (row['Photo Link (Optional)'] && row['Photo Link (Optional)'].startsWith('http')) {
            html += `<img src="${row['Photo Link (Optional)']}" alt="Photo for ${row['Recipe Name']}" onerror="this.style.display='none'">`;
        }

        card.innerHTML = html;
        container.appendChild(card);
    });
}
