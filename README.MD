# What Colour Idiot Am I?

## Project Overview

A personality quiz web application that helps users discover their personality type using the DISC framework, represented by colors (Red, Blue, Yellow, Green). Users can take a quiz and receive personalized results with book recommendations via Amazon Affiliates.

## Project Status

**Current Phase:** Phase 5 - Content & Testing
**Last Updated:** January 14, 2026

### ✅ Completed
- Full file structure created
- Design system implemented (colors, typography, buttons per style guide)
- Landing page built and styled
- Quiz functionality complete (navigation, storage, validation)
- Results page complete (scoring, percentages, accordions, books)
- All pages responsive (mobile, tablet, desktop)

### 🔄 In Progress
- Awaiting real content (questions, descriptions, books)
- Testing with actual data

### ⏳ Todo Next
- Replace placeholder questions with real quiz questions
- Update personality descriptions
- Add real book data with Amazon Affiliate links
- Test entire user flow
- Deploy to hosting service

## Core Concept

The DISC personality framework maps to four color types:
- **Red** - Dominant personality
- **Blue** - Conscientious personality  
- **Yellow** - Influential personality
- **Green** - Steady personality

Users can be a mixture of all types, shown as percentages after completing the quiz.

## Technical Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Data Storage:** Session Storage (GDPR compliant, no PII)
- **Hosting:** TBD (must be free service)
- **Monetization:** Amazon Affiliates Program
- **Content Sources:** Freely available web resources (Google Images, Wikipedia, etc.)

## Application Structure

### 1. Landing Page
**Status:** Not Started

**Requirements:**
- [ ] Title and description
- [ ] Clear "Start Quiz" button
- [ ] Footer with disclaimer
- [ ] Responsive design

**Components:**
- `index.html` - Landing page structure
- `styles/landing.css` - Landing page styles
- `js/landing.js` - Landing page interactions

---

### 2. Quiz Question Pages
**Status:** Not Started

**Requirements:**
- [ ] One question per page
- [ ] Multiple choice (4 options, radio buttons)
- [ ] No pre-selected answers
- [ ] "Next" button (disabled until answer selected)
- [ ] "Back" button to review/change previous answers
- [ ] Progress indicator (X of Y questions answered)
- [ ] Questions stored in easily editable format
- [ ] Answers stored in session storage (GDPR compliant)

**User Flow:**
1. User sees question with 4 radio button options
2. Next button is disabled by default
3. User selects an answer → Next button enables
4. User clicks Next → Progress saves to session storage
5. User can click Back to change previous answers
6. Process repeats until all questions answered

**Data Structure:**
```javascript
// Session storage structure
{
  currentQuestion: 0,  // 0-9 for 10 questions
  answers: {
    0: "A",  // A=Red, B=Blue, C=Yellow, D=Green
    1: "C",
    2: "B"
  },
  totalQuestions: 10
}
```

**Scoring Algorithm:**
```javascript
// Count each answer type
// A answers = Red score
// B answers = Blue score  
// C answers = Yellow score
// D answers = Green score
// Convert to percentages (score/10 * 100)
```

**Components:**
- `quiz.html` - Quiz page structure
- `styles/quiz.css` - Quiz page styles
- `js/quiz.js` - Quiz logic and navigation
- `data/questions.json` - Question bank (easily editable)

---

### 3. Summary/Results Page
**Status:** Not Started

**Requirements:**
- [ ] Display primary personality type (color)
- [ ] Show percentage alignment for all 4 types
- [ ] Personality type description
- [ ] Clickable other personality types to view descriptions
- [ ] Book recommendations specific to personality type
- [ ] Share website button (copy link)
- [ ] Amazon Affiliate links properly configured

**Book Display Requirements:**
- [ ] Book cover image
- [ ] Book title
- [ ] Short description
- [ ] Price
- [ ] Purchase button with Amazon Affiliate link

**Scoring Logic:**
- TBD (to be provided)
- Each answer maps to one or more personality types
- Final percentages calculated from all answers
- Primary type = highest percentage

**Components:**
- `results.html` - Results page structure
- `styles/results.css` - Results page styles
- `js/results.js` - Results calculation and display
- `data/personalities.json` - Personality descriptions
- `data/books.json` - Book recommendations by type

---

## Key Features Checklist

### Functionality
- [ ] Quiz navigation (Next/Back)
- [ ] Answer validation
- [ ] Progress tracking
- [ ] Score calculation
- [ ] Results display
- [ ] Share functionality
- [ ] Amazon Affiliate integration

### Content Management
- [ ] Questions in editable JSON format
- [ ] Personality descriptions in editable format
- [ ] Book data in editable format
- [ ] Easy to update without code changes

### Compliance & Privacy
- [ ] GDPR compliant storage (session only)
- [ ] No PII collected
- [ ] Clear disclaimer in footer
- [ ] Data cleared after session ends

### Responsiveness
- [ ] Mobile design (priority)
- [ ] Tablet design
- [ ] Desktop design
- [ ] Common screen sizes tested

---

## File Structure

```
PersonalityQuiz/
├── README.MD
├── index.html                 # Landing page
├── quiz.html                  # Quiz page
├── results.html               # Results page
├── css/
│   ├── common.css            # Shared styles
│   ├── landing.css           # Landing page styles
│   ├── quiz.css              # Quiz page styles
│   └── results.css           # Results page styles
├── js/
│   ├── common.js             # Shared utilities
│   ├── landing.js            # Landing page logic
│   ├── quiz.js               # Quiz logic
│   └── results.js            # Results logic
├── data/
│   ├── questions.json        # Quiz questions
│   ├── personalities.json    # Personality descriptions
│   └── books.json            # Book recommendations
└── assets/
    └── images/               # Images and icons
```

---

## Amazon Affiliates Integration

**Status:** Not Configured

**Requirements:**
- [ ] Register for Amazon Associates program
- [ ] Get affiliate ID/tracking code
- [ ] Format product links correctly
- [ ] Test commission tracking

**Link Format:**
```
https://www.amazon.com/dp/[PRODUCT_ID]?tag=[AFFILIATE_ID]
```

---

## Development Phases

### Phase 1: Project Setup ✓
- [x] Create README.MD
- [x] Create file structure
- [ ] Set up version control (optional)

### Phase 2: Landing Page ✓
- [x] HTML structure
- [x] CSS styling with design system
- [x] Responsive design
- [x] Footer with disclaimer
- [x] "Start Quiz" button functionality

### Phase 3: Quiz Functionality ✓
- [x] Question data structure (JSON)
- [x] Quiz page HTML/CSS
- [x] Navigation logic (Next/Back)
- [x] Progress tracking
- [x] Answer storage (session)
- [x] Validation (Next button disabled until answer selected)
- [x] Radio button styling per design system

### Phase 4: Results Page ✓
- [x] Scoring algorithm implementation
- [x] Results calculation
- [x] Personality descriptions display
- [x] Results page HTML/CSS
- [x] Share functionality
- [x] Accordions for other personality types
- [x] Book recommendations display
- [x] Amazon Affiliate link structure

### Phase 5: Content & Monetization
- [ ] Write quiz questions
- [ ] Write personality descriptions
- [ ] Source book recommendations
- [ ] Add book images
- [ ] Configure Amazon Affiliate links

### Phase 6: Testing & Refinement
- [ ] Cross-browser testing
- [ ] Responsive design testing
- [ ] User flow testing
- [ ] Affiliate link testing

### Phase 7: Deployment
- [ ] Choose hosting service
- [ ] Deploy application
- [ ] Test live site
- [ ] Verify affiliate tracking

---

## Notes & Decisions

### Design Considerations
- Mobile-first approach (most important use case)
- Simple, clean interface
- Color scheme should reflect personality colors
- Accessibility considerations

### Technical Decisions
- Using vanilla JavaScript (no frameworks for simplicity)
- Session storage for GDPR compliance
- JSON files for easy content updates
- Static site (no backend needed)

### Decisions Made

#### Quiz Structure
- **Total Questions:** 10
- **Scoring Logic:** Simple mapping - A=Red, B=Blue, C=Yellow, D=Green
- **Questions Source:** To be provided by owner
- **Personality Descriptions:** To be provided by owner
- **Book Recommendations:** 3 per personality type, to be provided by owner

#### Design System ✓

**Colors:**
- Background: `#F8F8F8`
- Primary: `#4942F5` (vibrant blue/purple)
- Secondary: `#4A96FF` (lighter blue)
- Tertiary: `#6C7280` (gray)

**Derived Colors (added during development):**
- Primary Light: `#E8E7FD` (light shade of primary for selected states)
- Border: `#D1D5DB` (gray border for form elements)

**Typography:**
- **Headings:** Syne (Bold)
  - Title 1: 48px
  - Title 2: 32px
  - Title 3: 24px
  - Title 4: 20px
- **Body Text:** Tahoma
  - Subtitle: 16px (Bold/Regular)
  - Body: 14px (Bold/Regular)
  - Caption: 13px Bold / 12px Regular
  - Label: 10px (Bold/Regular)

**Buttons:**
- Primary: Filled with #4942F5, white text
- Secondary: Outlined/ghost style
- Radio buttons: Circle outline (unselected), filled with #4942F5 (selected)

**Design Approach:**
- **Tone:** Playful/fun (matching "What Colour Idiot Am I?" title)
- **Accordions:** Used for viewing other personality types on results page

#### Monetization
- **Amazon Affiliates:** Placeholder links for now (no account yet)
- **Region:** TBD when account created

#### Features
- **Share Functionality:** Copy homepage URL only (results sharing for future iteration)
- **Footer Disclaimer:** "This quiz is for entertainment purposes only and is not a professional psychological assessment. We use session storage only - no personal data is collected or stored."

### Content Status
- [x] **Quiz questions and answers** - ✓ Real questions added to `data/questions.json`
- [x] **Personality descriptions** - ✓ Full descriptions added to `data/personalities.json`
- [ ] **Book recommendations** - Placeholder books in `data/books.json` need:
  - Real book cover images (URLs or files in `assets/images/`)
  - Actual Amazon product IDs
  - Your Amazon Affiliate ID (replace `YOUR-AFFILIATE-ID`)
  - Current accurate prices

---

## Useful Resources

- DISC Personality Framework: [Wikipedia](https://en.wikipedia.org/wiki/DISC_assessment)
- Amazon Associates: [Amazon Affiliates Program](https://affiliate-program.amazon.com/)
- GDPR Compliance: Session storage only, no cookies, no PII
- Free Hosting Options: GitHub Pages, Netlify, Vercel

---

## Maintenance Log

| Date | Change | Status |
|------|--------|--------|
| 2026-01-14 | Project initialized, README created | ✓ |
| 2026-01-14 | Clarified requirements: 10 questions, A/B/C/D scoring, content to be provided | ✓ |
| 2026-01-14 | Style guide received and documented | ✓ |
| 2026-01-14 | Complete file structure created (HTML, CSS, JS, data) | ✓ |
| 2026-01-14 | Landing page built with design system styling | ✓ |
| 2026-01-14 | Quiz page complete with navigation and session storage | ✓ |
| 2026-01-14 | Results page complete with scoring, accordions, and book recommendations | ✓ |
| 2026-01-14 | All placeholder content added to data files | ✓ |
| 2026-01-14 | Real quiz questions updated in questions.json | ✓ |
| 2026-01-14 | Title styling updated to explicit Title 1 style | ✓ |
| 2026-01-14 | Real personality descriptions added to personalities.json | ✓ |
| 2026-01-14 | Fixed Syne font loading in HTML head | ✓ |
| 2026-01-14 | Fixed progress bar width to match quiz card | ✓ |
| 2026-01-14 | Updated radio button styling with bordered design and color states | ✓ |

