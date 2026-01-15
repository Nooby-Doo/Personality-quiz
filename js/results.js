/**
 * Results Page JavaScript
 * What Colour Idiot Am I?
 */

let results = null;
let personalitiesData = null;
let booksData = null;

// Initialize results page on load
document.addEventListener('DOMContentLoaded', function() {
    initializeResults();
});

/**
 * Initialize the results page
 */
async function initializeResults() {
    try {
        // Get results from session storage
        const resultsString = sessionStorage.getItem('quizResults');
        if (!resultsString) {
            // No results found, redirect to home
            window.location.href = 'index.html';
            return;
        }
        
        results = JSON.parse(resultsString);
        
        // Load personality descriptions and book data
        const [personalitiesResponse, booksResponse] = await Promise.all([
            fetch('data/personalities.json'),
            fetch('data/books.json')
        ]);
        
        personalitiesData = await personalitiesResponse.json();
        booksData = await booksResponse.json();
        
        // Display results
        displayPrimaryPersonality();
        displayPercentages();
        displayOtherPersonalities();
        displayBooks();
        
    } catch (error) {
        console.error('Error loading results:', error);
        alert('Error loading results. Please try again.');
        window.location.href = 'index.html';
    }
}

/**
 * Display the primary personality type
 */
function displayPrimaryPersonality() {
    const primaryType = results.primary;
    const personality = personalitiesData[primaryType];
    
    // Update color circle
    const colorDiv = document.getElementById('personality-color');
    colorDiv.className = `personality-color ${primaryType.toLowerCase()}`;
    
    // Update name
    const nameElement = document.getElementById('personality-name');
    nameElement.textContent = `You are ${primaryType}!`;
    nameElement.style.color = getPersonalityColor(primaryType);
    
    // Update description
    document.getElementById('primary-description').textContent = personality.description;
}

/**
 * Display all personality percentages
 */
function displayPercentages() {
    const container = document.getElementById('percentages-grid');
    const percentages = results.percentages;
    
    // Sort by percentage (highest first)
    const sorted = Object.entries(percentages).sort((a, b) => b[1] - a[1]);
    
    sorted.forEach(([type, percentage]) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'percentage-item';
        
        const colorDiv = document.createElement('div');
        colorDiv.className = `percentage-color ${type.toLowerCase()}`;
        
        const labelDiv = document.createElement('div');
        labelDiv.className = 'percentage-label';
        labelDiv.textContent = type;
        
        const valueDiv = document.createElement('div');
        valueDiv.className = 'percentage-value';
        valueDiv.textContent = `${percentage}%`;
        
        itemDiv.appendChild(colorDiv);
        itemDiv.appendChild(labelDiv);
        itemDiv.appendChild(valueDiv);
        container.appendChild(itemDiv);
    });
}

/**
 * Display other personality types as accordions
 */
function displayOtherPersonalities() {
    const container = document.getElementById('other-personalities');
    const primaryType = results.primary;
    
    // Get all personality types except the primary one
    const otherTypes = Object.keys(personalitiesData).filter(type => type !== primaryType);
    
    otherTypes.forEach(type => {
        const personality = personalitiesData[type];
        
        const accordion = document.createElement('div');
        accordion.className = 'accordion';
        
        const header = document.createElement('div');
        header.className = 'accordion-header';
        header.onclick = () => toggleAccordion(accordion);
        
        const title = document.createElement('span');
        title.className = 'accordion-title';
        title.textContent = `${type} Personality`;
        title.style.color = getPersonalityColor(type);
        
        const icon = document.createElement('span');
        icon.className = 'accordion-icon';
        icon.textContent = '▼';
        
        header.appendChild(title);
        header.appendChild(icon);
        
        const content = document.createElement('div');
        content.className = 'accordion-content';
        
        const body = document.createElement('div');
        body.className = 'accordion-body';
        body.textContent = personality.description;
        
        content.appendChild(body);
        accordion.appendChild(header);
        accordion.appendChild(content);
        container.appendChild(accordion);
    });
}

/**
 * Toggle accordion open/close
 */
function toggleAccordion(accordion) {
    accordion.classList.toggle('active');
}

/**
 * Display book recommendations
 */
function displayBooks() {
    const container = document.getElementById('books-grid');
    const primaryType = results.primary;
    const books = booksData[primaryType] || [];
    
    books.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        
        const img = document.createElement('img');
        img.className = 'book-image';
        img.src = book.image;
        img.alt = book.title;
        img.onerror = () => {
            img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="300"%3E%3Crect fill="%23f0f0f0" width="200" height="300"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EBook Cover%3C/text%3E%3C/svg%3E';
        };
        
        const title = document.createElement('h4');
        title.className = 'book-title';
        title.textContent = book.title;
        
        const description = document.createElement('p');
        description.className = 'book-description';
        description.textContent = book.description;
        
        const price = document.createElement('div');
        price.className = 'book-price';
        price.textContent = book.price;
        
        const button = document.createElement('a');
        button.href = book.affiliateLink;
        button.target = '_blank';
        button.rel = 'noopener noreferrer';
        button.className = 'btn-primary book-button';
        button.textContent = 'Buy on Amazon';
        
        bookCard.appendChild(img);
        bookCard.appendChild(title);
        bookCard.appendChild(description);
        bookCard.appendChild(price);
        bookCard.appendChild(button);
        container.appendChild(bookCard);
    });
}

/**
 * Get color for personality type
 */
function getPersonalityColor(type) {
    const colors = {
        'Red': '#CC0000',
        'Blue': '#0000CC',
        'Yellow': '#B8860B',
        'Green': '#008000'
    };
    return colors[type] || '#000000';
}

/**
 * Retake quiz
 */
function retakeQuiz() {
    sessionStorage.clear();
    window.location.href = 'index.html';
}

/**
 * Share quiz
 */
async function shareQuiz() {
    const url = window.location.origin + window.location.pathname.replace('results.html', 'index.html');
    
    try {
        // Try to use the Web Share API if available (mobile)
        if (navigator.share) {
            await navigator.share({
                title: 'What Colour Idiot Am I?',
                text: 'I just discovered my personality type! Find out yours:',
                url: url
            });
        } else {
            // Fallback: Copy to clipboard
            await navigator.clipboard.writeText(url);
            showToast();
        }
    } catch (error) {
        // If all fails, try the old-fashioned way
        const textArea = document.createElement('textarea');
        textArea.value = url;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showToast();
        } catch (err) {
            alert('Unable to copy link. Please copy manually: ' + url);
        }
        document.body.removeChild(textArea);
    }
}

/**
 * Show toast notification
 */
function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
