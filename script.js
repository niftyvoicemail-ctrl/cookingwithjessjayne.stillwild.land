// Published Google Sheet CSV link
const googleSheetCsvUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ_4hLMSpLx0ffJIKHkcWNCRQxJ51DutKW-yUZEVZEJMpLeLhYOw6qWAe17Xlp63oyFQP8Wu9F5uhde/pub?gid=546386295&single=true&output=csv';

const container = document.getElementById('tips-container');
const sortSelect = document.getElementById('sort-select');
let allTips = [];

// Make text safe before putting it on the page
function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

// First non-empty value from the columns whose header starts with `prefix`
// (handles capital/lowercase headers and duplicate headers like two "Name" columns)
function pick(headers, row, prefix) {
    for (let i = 0; i < headers.length; i++) {
        if (headers[i].startsWith(prefix) && row[i] && row[i].trim()) {
            return row[i].trim();
        }
    }
    return '';
}

Papa.parse(googleSheetCsvUrl, {
    download: true,
    header: false,
    skipEmptyLines: true,
    complete: function (results) {
        const rows = results.data;
        if (rows.length < 2) { renderTips('newest'); return; }

        const headers = rows[0].map(h => h.trim().toLowerCase());

        rows.slice(1).forEach(row => {
            const approved = pick(headers, row, 'approved').toLowerCase();
            if (!['yes', 'y', 'true', 'x'].includes(approved)) return;

            allTips.push({
                name:   pick(headers, row, 'name'),
                recipe: pick(headers, row, 'recipe'),
                tip:    pick(headers, row, 'your tip'),
                photo:  pick(headers, row, 'photo')
            });
        });

        renderTips('newest');
    },
    error: function () {
        container.innerHTML = '<p style="text-align:center;">Tips could not be loaded right now. Please try again later.</p>';
    }
});

sortSelect.addEventListener('change', (e) => renderTips(e.target.value));

function renderTips(sortType) {
    container.innerHTML = '';

    if (allTips.length === 0) {
        container.innerHTML = '<p style="text-align:center;">No tips have been approved yet. Check back soon!</p>';
        return;
    }

    const sortedTips = [...allTips];

    if (sortType === 'recipe') {
        sortedTips.sort((a, b) => a.recipe.toLowerCase().localeCompare(b.recipe.toLowerCase()));
    } else {
        sortedTips.reverse(); // newest submissions are at the bottom of the sheet
    }

    sortedTips.forEach(t => {
        const card = document.createElement('div');
        card.className = 'tip-card';

        const recipe = esc(t.recipe) || 'General Tip';
        let html = `
            <h3>${recipe}</h3>
            <p class="author">Shared by: ${esc(t.name) || 'Anonymous'}</p>
            <p>${esc(t.tip)}</p>
        `;

        if (/^https?:\/\//i.test(t.photo)) {
            html += `<img src="${esc(t.photo)}" alt="Photo for ${recipe}" onerror="this.style.display='none'">`;
        }

        card.innerHTML = html;
        container.appendChild(card);
    });
}
