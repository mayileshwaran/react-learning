// Auto-extracted from React_30_Day_Practical_React_Developer_Handbook.pdf
// Shared course configuration, exact 30-session schedule, holidays, and all 30 chapters

window.LEARNING_CONFIG = {
  "courseTitle": "React.js: The Complete 30-Day Practical Handbook",
  "startDate": "2026-12-30",
  "finishDate": "2027-02-05",
  "studyTime": "5:30 PM to 6:30 PM",
  "durationMinutes": 60,
  "totalSessions": 30,
  "holidays": {
    "2027-01-01": {
      "name": "New Year's Day",
      "type": "Government Holiday"
    },
    "2027-01-15": {
      "name": "Pongal",
      "type": "Government Holiday"
    },
    "2027-01-16": {
      "name": "Thiruvalluvar Day",
      "type": "Government Holiday"
    },
    "2027-01-17": {
      "name": "Uzhavar Thirunal",
      "type": "Government Holiday"
    },
    "2027-01-22": {
      "name": "Thai Poosam",
      "type": "Government Holiday"
    },
    "2027-01-26": {
      "name": "Republic Day",
      "type": "Government Holiday"
    },
    "2027-01-27": {
      "name": "Additional Holiday",
      "type": "Additional Holiday"
    },
    "2027-01-28": {
      "name": "Additional Holiday",
      "type": "Additional Holiday"
    }
  },
  "scheduleMap": [
    {
      "day": 1,
      "date": "2026-12-30"
    },
    {
      "day": 2,
      "date": "2026-12-31"
    },
    {
      "day": 3,
      "date": "2027-01-02"
    },
    {
      "day": 4,
      "date": "2027-01-03"
    },
    {
      "day": 5,
      "date": "2027-01-04"
    },
    {
      "day": 6,
      "date": "2027-01-05"
    },
    {
      "day": 7,
      "date": "2027-01-06"
    },
    {
      "day": 8,
      "date": "2027-01-07"
    },
    {
      "day": 9,
      "date": "2027-01-08"
    },
    {
      "day": 10,
      "date": "2027-01-09"
    },
    {
      "day": 11,
      "date": "2027-01-10"
    },
    {
      "day": 12,
      "date": "2027-01-11"
    },
    {
      "day": 13,
      "date": "2027-01-12"
    },
    {
      "day": 14,
      "date": "2027-01-13"
    },
    {
      "day": 15,
      "date": "2027-01-14"
    },
    {
      "day": 16,
      "date": "2027-01-18"
    },
    {
      "day": 17,
      "date": "2027-01-19"
    },
    {
      "day": 18,
      "date": "2027-01-20"
    },
    {
      "day": 19,
      "date": "2027-01-21"
    },
    {
      "day": 20,
      "date": "2027-01-23"
    },
    {
      "day": 21,
      "date": "2027-01-24"
    },
    {
      "day": 22,
      "date": "2027-01-25"
    },
    {
      "day": 23,
      "date": "2027-01-29"
    },
    {
      "day": 24,
      "date": "2027-01-30"
    },
    {
      "day": 25,
      "date": "2027-01-31"
    },
    {
      "day": 26,
      "date": "2027-02-01"
    },
    {
      "day": 27,
      "date": "2027-02-02"
    },
    {
      "day": 28,
      "date": "2027-02-03"
    },
    {
      "day": 29,
      "date": "2027-02-04"
    },
    {
      "day": 30,
      "date": "2027-02-05"
    }
  ]
};

window.CHAPTERS_DATA = [
  {
    "day": 1,
    "title": "React Introduction, Vite Setup and Your First Profile App",
    "week": "Week 1 · React Fundamentals",
    "weekNumber": 1,
    "plannedDate": "2026-12-30",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Almost every company that builds a web product with React starts a project with a fast tool such as Vite. A new developer is first asked to run the project locally, find the screen that needs a change, and make that change safely. Today you do exactly that work on a small project, so the steps feel familiar when you join a team.",
    "learningObjectives": [
      "How a React project is created with Vite and what each generated file does.",
      "How to run the development server and see changes in the browser instantly.",
      "How to build a first React screen: a personal profile page with its own styles.",
      "How to change components and CSS and watch the result."
    ],
    "theory": [
      "React builds the user interface from components. A component is a JavaScript function that returns JSX, which looks like HTML. The browser never runs your JSX directly: Vite converts it to JavaScript when the page loads.",
      "A React app is usually a Single Page Application (SPA). The browser loads one HTML file, and React draws the screens. Vite serves your files during development and rebuilds only the part you changed, which is why the page updates in a moment."
    ],
    "syntaxRules": [
      "Component names start with a capital letter: App, ProfileCard, Navbar.",
      "A component returns one root element: a div, a main element or a fragment.",
      "Use className instead of class in JSX.",
      "Files that contain JSX use the .jsx extension.",
      "Import CSS with import './App.css' inside the component file."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Terminal commands to create and run the project",
        "lang": "bash",
        "code": "npm create vite@latest my-profile-app -- --template react\ncd my-profile-app\nnpm install\nnpm run dev"
      },
      {
        "label": "Example 2: Plain text and a heading in JSX (src/App.jsx)",
        "lang": "jsx",
        "code": "function App() {\n  return (\n    <div>\n      <h1>My First React App</h1>\n      <p>Learning React with Vite.</p>\n    </div>\n  );\n}\n\nexport default App;"
      },
      {
        "label": "Example 3: Values from variables inside JSX (src/App.jsx)",
        "lang": "jsx",
        "code": "function App() {\n  const name = 'Asha Rao';\n  const role = 'Junior React Developer';\n  const city = 'Pune';\n\n  return (\n    <div>\n      <h1>{name}</h1>\n      <p>{role} — {city}</p>\n    </div>\n  );\n}\n\nexport default App;"
      }
    ],
    "practicalNotes": [
      "Example 4 is the complete profile app below. Notice how the same structure grows from three lines into a styled page."
    ],
    "codeExamples": {
      "intro": "Create the project with the Terminal commands from Example 1. Then replace the two files below. You will keep these files for the rest of Week 1.",
      "files": [
        {
          "label": "src/App.jsx",
          "lang": "jsx",
          "code": "import './App.css';\n\nfunction App() {\n  const name = 'Asha Rao';\n  const role = 'Junior React Developer';\n  const city = 'Pune';\n\n  return (\n    <main className=\"page\">\n      <div className=\"profile-card\">\n        <div className=\"avatar\">AR</div>\n        <h1>{name}</h1>\n        <p className=\"role\">{role}</p>\n        <p className=\"city\">{city}</p>\n        <div className=\"skills\">\n          <span>HTML</span>\n          <span>CSS</span>\n          <span>JavaScript</span>\n          <span>Bootstrap</span>\n          <span>React</span>\n        </div>\n      </div>\n    </main>\n  );\n}\n\nexport default App;"
        },
        {
          "label": "src/App.css",
          "lang": "css",
          "code": ".page {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  background: #e0f2fe;\n}\n.profile-card {\n  background: #ffffff;\n  padding: 2rem;\n  border-radius: 16px;\n  text-align: center;\n  width: 340px;\n  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);\n}\n.avatar {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: #0d9488;\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  margin: 0 auto 1rem;\n  font-weight: 700;\n}\n.role { color: #0d9488; font-weight: 600; }\n.skills { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-top: 1rem; }\n.skills span { background: #1e293b; color: #fff; padding: 0.3rem 0.75rem; border-radius: 999px; font-size: 0.8rem; }"
        },
        {
          "label": "src/index.css (replace the contents with this)",
          "lang": "css",
          "code": "* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nbody {\n  font-family: system-ui, -apple-system, sans-serif;\n  color: #0f172a;\n}"
        }
      ],
      "steps": [
        "Step 1: npm create vite@latest creates a folder with package.json, index.html and a src folder. The -- -- template react flag chooses the React template.",
        "Step 2: npm install downloads the libraries listed in package.json. Run it once after you create the project or clone it.",
        "Step 3: npm run dev starts Vite. Keep this terminal open while you work.",
        "Step 4: main.jsx mounts App into the div with the id root in index.html. You normally do not change this file on Day 1.",
        "Step 5: App.jsx declares three variables. The curly braces put their values into the JSX, so the page shows real text.",
        "Step 6: The class names such as profile-card connect the JSX to rules in App.css.",
        "Step 7: The skill list uses fixed items for now. On Day 7 you will generate the same list with map()."
      ]
    },
    "expectedOutput": "A centred white card on a light blue background. It shows a teal circle with the letters AR, the name Asha Rao, the role Junior React Developer in teal, the location Pune, and five dark pills labelled HTML, CSS, JavaScript, Bootstrap and React. Saving App.jsx updates the page without a manual refresh.",
    "realWorldApplication": "Profile cards appear in team pages, employee directories, comment sections and dashboards. The first task a junior developer receives is often a small change to a card: a new field, a new colour or a corrected label. Today you practise exactly this change in a safe project.",
    "exercises": {
      "handsOnTask": "Change the profile so that it shows your own name, your own role and your own city. Add one new skill to the skills list. Keep the same structure and do not delete any element.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a personal profile page for yourself. It must have: a name, a role, a city, an avatar with your initials, at least five skills, and a background colour you choose. Use only App.jsx and App.css, so the work stays focused."
        },
        {
          "type": "box",
          "label": "Checklist for your mini project",
          "lang": "jsx",
          "code": ""
        }
      ],
      "interviewQuestions": [
        "What is React and what problem does it solve?",
        "What is the difference between a React component and an HTML element?",
        "Why does Vite start so quickly?",
        "Why does JSX use className instead of class?",
        "What is the purpose of the root element in index.html?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Write a component named Greeting that shows Hello and a name variable",
          "lang": "jsx",
          "code": "function Greeting() {\n  const name = 'Asha';\n  return (\n    <div>\n      <h2>Hello, {name}!</h2>\n    </div>\n  );\n}\n\nexport default Greeting;"
        },
        {
          "type": "explanation",
          "text": "Explanation: the function name starts with a capital letter, it returns one root element, and the variable appears inside curly braces."
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Show a city and a country inside one paragraph",
          "lang": "jsx",
          "code": "function Location() {\n  const city = 'Pune';\n  const country = 'India';\n  return <p>{city}, {country}</p>;\n}"
        },
        {
          "type": "explanation",
          "text": "Explanation: a comma between two expressions inside a paragraph is plain text. Each variable is placed inside its own pair of curly braces."
        }
      ],
      "dailyAssignment": "Build the profile page from the mini-project checklist. Add a second section called Contact with an email address and a phone number placeholder. Take a screenshot of the finished page and keep the project folder. You will continue this project on Day 2."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Blank white page",
          "cause": "Error in App.jsx or a missing export",
          "fix": "Read the red error in the terminal and the browser console; check export default App"
        },
        {
          "problem": "Text not styled",
          "cause": "CSS file not imported",
          "fix": "Add import './App.css' at the top of App.jsx"
        },
        {
          "problem": "Warning: Use className",
          "cause": "Used class= in JSX",
          "fix": "Change class to className"
        },
        {
          "problem": "Old text still shows",
          "cause": "Terminal stopped or file not saved",
          "fix": "Save the file; restart npm run dev if the page stops updating"
        },
        {
          "problem": "Port already in use",
          "cause": "Another dev server is running",
          "fix": "Stop the other server or use the port Vite shows"
        }
      ],
      "notes": [],
      "solveIndependently": [
        "Read the first red line in the terminal. It names the file and line number.",
        "Open the browser console (F12, Console tab). A message such as \"Element type is invalid\" points to a wrong import or export.",
        "Undo your last change. If the page works again, the change caused the problem; change it in smaller steps.",
        "Compare your file with the complete code in this chapter, line by line.",
        "Search the exact error text in the official React or Vite documentation before asking for help."
      ]
    },
    "checklist": [
      "I can create a Vite React project with npm create vite.",
      "I can start and stop the development server.",
      "I know that components are functions that return JSX.",
      "I can insert a variable into JSX with curly braces.",
      "I can style a component by importing a CSS file.",
      "I can read the first error message in the terminal."
    ]
  },
  {
    "day": 2,
    "title": "JSX: Reusable UI Sections, Dynamic Data and Conditional Content",
    "week": "Week 1 · React Fundamentals",
    "weekNumber": 1,
    "plannedDate": "2026-12-31",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Companies use JSX in every screen they build. Product pages show prices, status labels and messages that change with the data. A junior developer who reads and writes JSX confidently can change a label, hide a button for guests or show an error message without breaking the layout.",
    "learningObjectives": [
      "How JSX turns HTML-like code into React elements.",
      "How to insert JavaScript expressions, lists of text and conditional content into JSX.",
      "How to use fragments to return several elements without an extra wrapper.",
      "How to split the profile page into a reusable ProfileCard component."
    ],
    "theory": [
      "JSX is a syntax extension. Each JSX element is compiled into a call to React that describes what should appear on screen. You can put any JavaScript expression inside curly braces: a variable, a calculation, a function call or a conditional expression. A statement such as if or for cannot go inside the braces; compute the value before the return instead.",
      "The main JSX rules are: close every tag, use className, return one root element, and use camelCase for attributes such as tabIndex or onClick."
    ],
    "syntaxRules": [
      "Expressions go inside { } : {user.name}, {price * quantity}, {isOnline ? 'Online' : 'Offline'}.",
      "Use <> and </> (a fragment) when you need siblings without an extra div.",
      "Use {/* comment */} for comments inside JSX.",
      "Self-closing tags need a slash: <img />, <input />, <br />.",
      "Use && only with a true or false value, for example {isAdmin && <AdminPanel />}."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Expressions and calculations (src/App.jsx)",
        "lang": "jsx",
        "code": "const price = 499;\nconst quantity = 3;\nreturn <p>Total: {price * quantity}</p>;"
      },
      {
        "label": "Example 2: Conditional content with a ternary (src/App.jsx)",
        "lang": "jsx",
        "code": "const isOnline = true;\nreturn <span className={isOnline ? 'online' : 'offline'}>{isOnline ? 'Online' : 'Offline'}</span>;"
      },
      {
        "label": "Example 3: Fragments and comments (src/App.jsx)",
        "lang": "jsx",
        "code": "return (\n  <>\n    {/* Render sibling elements without an extra div */}\n    <h2>Profile Summary</h2>\n    <p>Active Developer</p>\n  </>\n);"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "You will build a reusable profile card and feed it data from a separate file. Create the folders src/components and src/data.",
      "files": [
        {
          "label": "src/data/profile.js",
          "lang": "js",
          "code": "export const profile = {\n  name: 'Asha Rao',\n  role: 'Junior React Developer',\n  city: 'Pune',\n  available: true,\n  skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React'],\n};"
        },
        {
          "label": "src/components/ProfileCard.jsx",
          "lang": "jsx",
          "code": "function ProfileCard({ profile }) {\n  const initials = profile.name\n    .split(' ')\n    .map((part) => part[0])\n    .join('');\n\n  return (\n    <div className=\"profile-card\">\n      <div className=\"avatar\">{initials}</div>\n      <h1>{profile.name}</h1>\n      <p className=\"role\">{profile.role}</p>\n      <p className=\"city\">{profile.city}</p>\n      <p className={profile.available ? 'status-ok' : 'status-off'}>\n        {profile.available ? 'Available for work' : 'Not available'}\n      </p>\n      <p className=\"skills-line\">{profile.skills.join(' · ')}</p>\n    </div>\n  );\n}\n\nexport default ProfileCard;"
        },
        {
          "label": "src/App.jsx",
          "lang": "jsx",
          "code": "import './App.css';\nimport { profile } from './data/profile';\nimport ProfileCard from './components/ProfileCard.jsx';\n\nfunction App() {\n  return (\n    <main className=\"page\">\n      <ProfileCard profile={profile} />\n    </main>\n  );\n}\n\nexport default App;"
        },
        {
          "label": "src/App.css (add these rules to the file from Day 1)",
          "lang": "css",
          "code": ".status-ok { color: #16a34a; font-weight: 600; margin: 0.5rem 0; }\n.status-off { color: #dc2626; font-weight: 600; margin: 0.5rem 0; }\n.skills-line { color: #475569; font-size: 0.9rem; margin-top: 0.5rem; }"
        }
      ],
      "steps": [
        "Step 1: profile.js exports a plain JavaScript object. Keeping data outside the component makes it easy to change later.",
        "Step 2: ProfileCard receives the object through a prop named profile. Props are covered fully on Day 4; for now treat them as the input to the component.",
        "Step 3: initials splits the name at spaces, takes the first letter of each part, and joins them. JavaScript runs before the return, not inside the JSX.",
        "Step 4: The ternary inside the paragraph chooses the text and the class name from profile.available.",
        "Step 5: profile.skills.join(' · ') builds one line of text from the array. This replaces five repeated list items.",
        "Step 6: App.jsx imports the component and the data, then renders the card once. Using the same component for a second person needs only a second object."
      ]
    },
    "expectedOutput": "The same profile card as Day 1, now produced by a component. The initials AR appear in the avatar, the status line reads Available for work in green, and the skills appear on one line separated by dots.",
    "realWorldApplication": "An e-commerce product card shows a name, a price, a stock message and a button that changes with the stock level. The same pattern, expressions plus conditional content, produces all of them. Developers write these in JSX every day.",
    "exercises": {
      "handsOnTask": "Change profile.js so that available is false. Confirm the status line changes to Not available in red. Then add a second skill-related message that shows only when the skills array has more than five items.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Product Card. Create src/data/product.js with name, price, rating and inStock. Create src/components/ProductCard.jsx that shows the name, the price with two decimals, a star rating in text (for example 4 out of 5), and a stock message. Show a Buy button only when the product is in stock."
        },
        {
          "type": "box",
          "label": "src/data/product.js (starter)",
          "lang": "jsx",
          "code": ""
        }
      ],
      "interviewQuestions": [
        "What is JSX and does the browser understand it directly?",
        "Can you put an if statement inside JSX curly braces? Why or why not?",
        "What is the difference between && and ternary in conditional rendering?",
        "What is a fragment and when would you use one?",
        "Why is className used instead of class?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Show \"Adult\" or \"Minor\" from an age variable",
          "lang": "jsx",
          "code": "const age = 20;\nreturn <p>{age >= 18 ? 'Adult' : 'Minor'}</p>;"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Return name and email without an extra wrapper",
          "lang": "jsx",
          "code": "return (\n  <>\n    <p>Asha Rao</p>\n    <p>asha@example.com</p>\n  </>\n);"
        },
        {
          "type": "explanation",
          "text": "Explanation: a fragment groups the two paragraphs without adding an element to the page, which keeps the layout clean."
        }
      ],
      "dailyAssignment": "Complete the Product Card mini-project and show it below the profile card in App.jsx. Take a screenshot of the page. Write one sentence for each rule you used: expression, ternary, &&, fragment, and comment."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Objects are not valid as a React child",
          "cause": "Rendered {profile} instead of one property",
          "fix": "Render profile.name, or a specific field"
        },
        {
          "problem": "Expressions do not appear as text",
          "cause": "A value is written as plain text inside JSX",
          "fix": "Put the value inside curly braces"
        },
        {
          "problem": "Adjacent JSX elements must be wrapped",
          "cause": "Two elements returned side by side",
          "fix": "Wrap them in <> </> or a div"
        },
        {
          "problem": "Cannot read properties of undefined",
          "cause": "The prop is missing or misspelled",
          "fix": "Check the prop name in App.jsx and in the component"
        },
        {
          "problem": "Button shows and hides at the wrong time",
          "cause": "Condition uses the wrong variable",
          "fix": "Print the variable with console.log to confirm its value"
        }
      ],
      "notes": [],
      "solveIndependently": [
        "Find the line number in the red error message and open that file at that line.",
        "Add console.log(profile) inside the component. If the output is undefined, the problem is in App.jsx or in the import.",
        "Check spelling and capital letters: profile.js, ProfileCard.jsx and the import path must match exactly.",
        "Remove parts of the JSX one at a time until the error disappears. The last removed part caused the problem."
      ]
    },
    "checklist": [
      "I can put a variable or calculation inside JSX.",
      "I can use a ternary for two possible texts.",
      "I can use && for an optional element.",
      "I can return siblings with a fragment.",
      "I can pass data to a component through a prop.",
      "I can find an error by reading the line number."
    ]
  },
  {
    "day": 3,
    "title": "Functional Components: Navbar, Sidebar, Footer and Dashboard",
    "week": "Week 1 · React Fundamentals",
    "weekNumber": 1,
    "plannedDate": "2027-01-02",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "A company dashboard is built from the same few layout parts on every page: a top bar, a side menu, a content area and a footer. Developers write each part once, then reuse it across dozens of pages. When the company changes the menu, one file changes.",
    "learningObjectives": [
      "How to write functional components and place them in separate files.",
      "How to build the layout of a dashboard from Navbar, Sidebar, Footer and Dashboard components.",
      "How to import and reuse components in App.jsx.",
      "How to keep a project folder organised so teammates can find code quickly."
    ],
    "theory": [
      "A functional component is a JavaScript function that returns JSX. The name starts with a capital letter, and it is usually exported as the default export of its file. React calls the function whenever it needs to draw the component.",
      "A component tree describes the whole screen. App renders the layout; the layout renders Navbar, Sidebar and the page content; each of those renders smaller parts. Reading the tree from top to bottom tells you what the user sees."
    ],
    "syntaxRules": [
      "One component per file, and the file name matches the component name: Navbar.jsx exports Navbar.",
      "Import with the path relative to the importing file: import Navbar from './components/Navbar.jsx'.",
      "Include the .jsx extension in the import path for components.",
      "Put reusable parts in src/components and full screens in src/pages.",
      "A component can render other components: <Navbar /> is an ordinary JSX tag."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A minimal component and its use",
        "lang": "jsx",
        "code": "function Badge() {\n  return <span className=\"badge\">Active</span>;\n}\n// Use: <Badge />"
      },
      {
        "label": "Example 2: A component that returns a list of links",
        "lang": "jsx",
        "code": "function NavLinks() {\n  return (\n    <nav>\n      <a href=\"#dashboard\">Dashboard</a>\n      <a href=\"#employees\">Employees</a>\n    </nav>\n  );\n}"
      },
      {
        "label": "Example 3: Reusing one component for different content",
        "lang": "jsx",
        "code": "function StatCard({ title, value }) {\n  return <div className=\"card\"><h3>{title}</h3><p>{value}</p></div>;\n}"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create this folder structure inside src: components/ for Navbar, Sidebar and Footer; pages/ for Dashboard.",
      "files": [
        {
          "label": "src/components/Navbar.jsx",
          "lang": "jsx",
          "code": "function Navbar() {\n  return (\n    <header className=\"navbar\">\n      <strong>EmployeeHub</strong>\n      <span>Signed in as Asha</span>\n    </header>\n  );\n}\nexport default Navbar;"
        },
        {
          "label": "src/components/Sidebar.jsx",
          "lang": "jsx",
          "code": "function Sidebar() {\n  return (\n    <aside className=\"sidebar\">\n      <a className=\"active\" href=\"#dashboard\">Dashboard</a>\n      <a href=\"#employees\">Employees</a>\n      <a href=\"#reports\">Reports</a>\n      <a href=\"#settings\">Settings</a>\n    </aside>\n  );\n}\nexport default Sidebar;"
        },
        {
          "label": "src/components/Footer.jsx",
          "lang": "jsx",
          "code": "function Footer() {\n  const year = new Date().getFullYear();\n  return <footer className=\"footer\">EmployeeHub © {year}</footer>;\n}\nexport default Footer;"
        },
        {
          "label": "src/pages/Dashboard.jsx",
          "lang": "jsx",
          "code": "function Dashboard() {\n  return (\n    <section>\n      <h1>Dashboard</h1>\n      <p>Welcome back to your team workspace.</p>\n      <div className=\"card-grid\">\n        <div className=\"card\">Total Staff: 24</div>\n        <div className=\"card\">On Leave: 2</div>\n        <div className=\"card\">Open Tasks: 7</div>\n      </div>\n    </section>\n  );\n}\nexport default Dashboard;"
        },
        {
          "label": "src/App.jsx",
          "lang": "jsx",
          "code": "import './App.css';\nimport Navbar from './components/Navbar.jsx';\nimport Sidebar from './components/Sidebar.jsx';\nimport Footer from './components/Footer.jsx';\nimport Dashboard from './pages/Dashboard.jsx';\n\nfunction App() {\n  return (\n    <div className=\"app\">\n      <Navbar />\n      <div className=\"body\">\n        <Sidebar />\n        <main className=\"content\"><Dashboard /></main>\n      </div>\n      <Footer />\n    </div>\n  );\n}\nexport default App;"
        },
        {
          "label": "src/App.css (replace the Day 2 rules with this layout)",
          "lang": "css",
          "code": ".app { min-height: 100vh; display: flex; flex-direction: column; }\n.navbar { background: #0f172a; color: #fff; padding: 1rem 1.5rem; display: flex; justify-content: space-between; }\n.body { display: flex; flex: 1; }\n.sidebar { width: 220px; background: #fff; padding: 1rem; border-right: 1px solid #e2e8f0; display: flex; flex-direction: column; gap: 0.5rem; }\n.sidebar a.active { background: #0d9488; color: #fff; padding: 0.5rem; border-radius: 6px; }\n.content { flex: 1; padding: 1.5rem; background: #f8fafc; }\n.footer { background: #e2e8f0; padding: 0.75rem 1.5rem; text-align: center; }"
        }
      ],
      "steps": [
        "Step 1: Each component file exports one function. App.jsx imports those functions by their file paths.",
        "Step 2: The class names app, body and content create the page structure. The body class uses flex so that the sidebar and content sit side by side.",
        "Step 3: Footer calls new Date() to show the current year. JavaScript runs inside the component each time it is drawn.",
        "Step 4: Dashboard is a page component. It lives in pages/ because it represents a full screen, while Navbar and Sidebar live in components/ because they are used on many screens.",
        "Step 5: Changing the menu means editing Sidebar.jsx only. Every page that renders Sidebar receives the change."
      ]
    },
    "expectedOutput": "A dark navy top bar with the text EmployeeHub on the left and Signed in as Asha on the right. Below it, a white sidebar with four links; Dashboard is highlighted in teal. The main area shows the heading Dashboard, a welcome sentence and three white cards. A grey footer shows EmployeeHub with the current year.",
    "realWorldApplication": "Admin panels at banks, hospitals and logistics companies all use this shell: a header, a side menu, a content area and a footer. The shell is written once and every screen is placed inside it.",
    "exercises": {
      "handsOnTask": "Add a fifth link called Leave Requests to Sidebar.jsx. Then create a new component called StatCard that receives a title and a value prop, and use it instead of the three plain card divs in Dashboard.jsx.",
      "miniProject": [
        {
          "type": "text",
          "text": "Add a Reports page. Create src/pages/Reports.jsx that shows a heading and three cards with report names. Show Reports in the content area when the user clicks Reports in the sidebar. For now, change App.jsx by hand to test the page; navigation with links is covered in Day 12."
        },
        {
          "type": "box",
          "label": "src/pages/Reports.jsx (starter)",
          "lang": "jsx",
          "code": ""
        }
      ],
      "interviewQuestions": [
        "What is a functional component?",
        "How do you organise components in a React project?",
        "What is the difference between a component in components/ and a page in pages/?",
        "Why does a component name start with a capital letter?",
        "How would you change the layout of many pages at once?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Create a Header component that shows a title and a subtitle",
          "lang": "jsx",
          "code": "function Header({ title, subtitle }) {\n  return (\n    <header>\n      <h1>{title}</h1>\n      <p>{subtitle}</p>\n    </header>\n  );\n}"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Use a component twice inside App",
          "lang": "jsx",
          "code": "function App() {\n  return (\n    <>\n      <Header title=\"Overview\" subtitle=\"Team summary\" />\n      <Header title=\"Reports\" subtitle=\"Monthly metrics\" />\n    </>\n  );\n}"
        },
        {
          "type": "explanation",
          "text": "Explanation: the same component can be used many times. Each use draws a new copy of its JSX."
        }
      ],
      "dailyAssignment": "Finish the layout with Navbar, Sidebar, Dashboard and Footer. Add the Reports page and the Leave Requests link. Write a short note listing which files you created and why each lives in its folder."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Element type is invalid: expected a string or a class/function",
          "cause": "Component not exported, or imported with wrong name",
          "fix": "Add export default; check the import line"
        },
        {
          "problem": "Module not found",
          "cause": "Wrong path or wrong capital letters in the file name",
          "fix": "Compare the import path with the real file name"
        },
        {
          "problem": "Component not showing",
          "cause": "Component rendered nowhere",
          "fix": "Add the tag inside App.jsx and save"
        },
        {
          "problem": "Layout looks broken",
          "cause": "Missing class name in CSS",
          "fix": "Check the class spelling in JSX and in App.css"
        },
        {
          "problem": "Duplicate page content",
          "cause": "Same component imported twice",
          "fix": "Remove the extra import and render once"
        }
      ],
      "notes": [],
      "solveIndependently": [
        "Read the file path in the error message and open that file first.",
        "Check that each component is exported with export default and imported with the same name.",
        "Temporarily replace the content of a component with a single paragraph to see whether the import works.",
        "Use the browser inspector (right-click, Inspect) to see which class names are applied to elements."
      ]
    },
    "checklist": [
      "I can write a function component that returns JSX.",
      "I can export and import components correctly.",
      "I know which files belong in components/ and which in pages/.",
      "I can build a layout from several components.",
      "I can explain the component tree of the dashboard."
    ]
  },
  {
    "day": 4,
    "title": "Props, Destructuring, Default Values and Reusable Employee Cards",
    "week": "Week 1 · React Fundamentals",
    "weekNumber": 1,
    "plannedDate": "2027-01-03",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Every company screen that shows a list of people, products or orders uses cards that receive data from a parent. The parent loads or stores the data; the card only displays it. This split is what lets a team change the card design once and see it on every page.",
    "learningObjectives": [
      "How a parent component passes data to a child with props.",
      "How to read props with destructuring and give them default values.",
      "How to build a reusable EmployeeCard and render it several times.",
      "How a child reports a click back to its parent with a callback prop."
    ],
    "theory": [
      "Props are the inputs of a component. They are written as attributes in JSX, collected into one object by React, and passed to the component function as its first argument. Props are read-only: a child must never change them.",
      "Data flows one way, from parent to child. When a child needs to tell the parent something, the parent passes a function as a prop and the child calls it."
    ],
    "syntaxRules": [
      "Pass text in quotes: <EmployeeCard name=\"Ravi Kumar\" />.",
      "Pass other values in braces: <EmployeeCard age={29} active={true} />.",
      "Destructure in the parameter list: function EmployeeCard({ name, role }).",
      "Give defaults with =: function EmployeeCard({ role = 'Unassigned' }).",
      "Name callback props with on, for example onSelect, and handlers with handle, for example handleSelect."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A child reads props (src/components/Greeting.jsx)",
        "lang": "jsx",
        "code": "function Greeting({ name, role }) {\n  return <p>{name} — {role}</p>;\n}"
      },
      {
        "label": "Example 2: Default value when a prop is missing",
        "lang": "jsx",
        "code": "function EmployeeCard({ name, role = 'Role not set' }) {\n  return <div><h3>{name}</h3><p>{role}</p></div>;\n}"
      },
      {
        "label": "Example 3: A child calls a function from its parent",
        "lang": "jsx",
        "code": "function ActionButton({ name, onSelect }) {\n  return <button onClick={() => onSelect(name)}>View profile</button>;\n}"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create src/data/employees.js and src/components/EmployeeCard.jsx, then replace src/pages/Employees.jsx. Keep the Day 3 layout in App.jsx.",
      "files": [
        {
          "label": "src/data/employees.js",
          "lang": "js",
          "code": "export const employees = [\n  { id: 1, name: 'Ravi Kumar', role: 'Frontend Engineer', department: 'Engineering', active: true },\n  { id: 2, name: 'Meera Shah', role: 'QA Lead', department: 'Engineering', active: true },\n  { id: 3, name: 'Arjun Rao', department: 'Product', active: false },\n];"
        },
        {
          "label": "src/components/EmployeeCard.jsx",
          "lang": "jsx",
          "code": "function EmployeeCard({ name, role = 'Role not set', department, active, onSelect }) {\n  return (\n    <article className=\"card\">\n      <h3>{name}</h3>\n      <p className={role === 'Role not set' ? 'muted' : ''}>{role}</p>\n      <p>{department}</p>\n      <span className={active ? 'badge-active' : 'badge-inactive'}>\n        {active ? 'Active' : 'Inactive'}\n      </span>\n      <button onClick={() => onSelect(name)}>View profile</button>\n    </article>\n  );\n}\nexport default EmployeeCard;"
        },
        {
          "label": "src/pages/Employees.jsx",
          "lang": "jsx",
          "code": "import { employees } from '../data/employees';\nimport EmployeeCard from '../components/EmployeeCard.jsx';\n\nfunction Employees() {\n  const handleSelect = (name) => alert(`Selected: ${name}`);\n\n  return (\n    <div className=\"card-row\">\n      <EmployeeCard {...employees[0]} onSelect={handleSelect} />\n      <EmployeeCard {...employees[1]} onSelect={handleSelect} />\n      <EmployeeCard {...employees[2]} onSelect={handleSelect} />\n    </div>\n  );\n}\nexport default Employees;"
        },
        {
          "label": "src/App.jsx (render Employees instead of Dashboard)",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "Add to src/App.css",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: employees.js is plain data. Each object holds the values one card needs.",
        "Step 2: EmployeeCard destructures its props in the parameter list. role has a default, so the card shows Role not set when no role is passed.",
        "Step 3: The active prop chooses the badge class and text with a ternary.",
        "Step 4: onSelect(name) is called only when the user clicks, because the click handler is an arrow function.",
        "Step 5: Employees.jsx passes each value explicitly. The third card omits role, so the default appears. Day 7 will replace the three repeated blocks with one map() call."
      ]
    },
    "expectedOutput": "Three employee cards in a row. Ravi Kumar and Meera Shah show green Active badges, with their roles and departments. Arjun Rao shows the grey text Role not set, the department Product, and a red Inactive badge. Clicking View profile opens a browser alert with the employee name.",
    "realWorldApplication": "A hospital staff directory, an HR portal and a support team page all show cards built from data. Each card receives its values from the parent. If the team adds a phone number, the change is made in the card component and the data file, not in every page.",
    "exercises": {
      "handsOnTask": "Add a phone field to each employee in employees.js. Show the phone number inside EmployeeCard with a Call label. Give phone a default value of Not provided.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Team Members page. Create src/data/team.js with five people. Render all five cards using the three-card pattern you have now, then write a note explaining what would be painful if the team had 200 people. Day 7 solves that problem."
        }
      ],
      "interviewQuestions": [
        "What are props and why are they read-only?",
        "How does a child send information back to its parent?",
        "What does function Card({ title = 'Untitled' }) do when title is missing?",
        "Why must you write onClick={() => onSelect(id)} and not onClick={onSelect(id)}?",
        "What is the difference between passing a string and passing a number as a prop?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: A Price component with a default currency symbol",
          "lang": "jsx",
          "code": "function Price({ amount, currency = '₹' }) {\n  return <span>{currency}{amount.toFixed(2)}</span>;\n}"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: A button that reports its label to the parent",
          "lang": "jsx",
          "code": "function LabelButton({ label, onReport }) {\n  return <button onClick={() => onReport(label)}>{label}</button>;\n}"
        },
        {
          "type": "explanation",
          "text": "Explanation: the child owns the button; the parent owns the reaction. The arrow function delays the call until a click happens."
        }
      ],
      "dailyAssignment": "Complete the phone-field task and add a Team Members page that reuses EmployeeCard with new data. Commit nothing yet; take a screenshot."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "onSelect is not a function",
          "cause": "Prop not passed by the parent",
          "fix": "Pass onSelect={handleSelect} from the parent"
        },
        {
          "problem": "Button calls the handler on page load",
          "cause": "onClick={onSelect(name)} runs immediately",
          "fix": "Use onClick={() => onSelect(name)}"
        },
        {
          "problem": "Prop is undefined",
          "cause": "Misspelled prop name",
          "fix": "Use the same name in the parent and in the destructuring list"
        },
        {
          "problem": "Default value not used",
          "cause": "Passed null or an empty string",
          "fix": "Defaults apply only to undefined; handle empty values in the component"
        },
        {
          "problem": "Props changed inside child",
          "cause": "Assigning to a destructured prop",
          "fix": "Compute a new value into a new variable"
        }
      ],
      "notes": [],
      "solveIndependently": [
        "Log the props object: function EmployeeCard(props) { console.log(props); ... }. Read exactly which names arrive.",
        "Compare the attribute names in the parent with the destructured names in the child.",
        "Click the button and watch the console. An error message names the function that is missing."
      ]
    },
    "checklist": [
      "I can pass strings, numbers and booleans as props.",
      "I can destructure props in the function parameters.",
      "I can give a prop a default value.",
      "I can pass a function prop and call it on click.",
      "I know that props must not be changed by the child."
    ]
  },
  {
    "day": 5,
    "title": "useState: Counter App and Task Manager (Add, Update, Delete)",
    "week": "Week 1 · React Fundamentals",
    "weekNumber": 1,
    "plannedDate": "2027-01-04",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Almost every interactive feature is state: a cart quantity, a selected tab, an open menu, a list of tasks. Companies expect a junior developer to add and change state correctly, because a wrong update causes stale screens and lost data.",
    "learningObjectives": [
      "How to store changing values with the useState Hook.",
      "How a state update makes React redraw the component.",
      "How to build a counter and a task manager that adds, edits and deletes items.",
      "How to update arrays and objects without changing the original state."
    ],
    "theory": [
      "useState returns two things: the current value and a function that changes it. Calling the function schedules a new render with the new value. The variable in the current render does not change until the next render.",
      "State must be replaced, not mutated. For arrays use map, filter or the spread operator; for objects use the spread operator. When the new value depends on the old one, use the function form: setCount(c => c + 1)."
    ],
    "syntaxRules": [
      "Import the Hook: import { useState } from 'react';",
      "Declare it at the top level of the component: const [count, setCount] = useState(0);",
      "Never write count = count + 1; that does not update the screen.",
      "Never change an array or object in place; create a new one.",
      "Give every list item a stable id so updates target the correct item."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A counter with the function form",
        "lang": "jsx",
        "code": "const [count, setCount] = useState(0);\nconst increment = () => setCount((c) => c + 1);"
      },
      {
        "label": "Example 2: Updating one object property",
        "lang": "jsx",
        "code": "setUser((prev) => ({ ...prev, role: 'Senior Developer' }));"
      },
      {
        "label": "Example 4: A controlled input with live preview",
        "lang": "jsx",
        "code": "const [text, setText] = useState('');\nreturn (\n  <>\n    <input value={text} onChange={(e) => setText(e.target.value)} />\n    <p>Preview: {text}</p>\n  </>\n);"
      },
      {
        "label": "Example 3: Adding an item to an array",
        "lang": "jsx",
        "code": "setTasks((prev) => [...prev, { id: Date.now(), title: text, done: false }]);"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create src/components/Counter.jsx and src/components/TaskManager.jsx. Then render both on the Tasks page.",
      "files": [
        {
          "label": "src/components/Counter.jsx",
          "lang": "jsx",
          "code": "import { useState } from 'react';\n\nfunction Counter({ step = 1 }) {\n  const [count, setCount] = useState(0);\n  return (\n    <div className=\"counter\">\n      <span>Count: {count}</span>\n      <button onClick={() => setCount((c) => c + step)}>+{step}</button>\n      <button onClick={() => setCount(0)}>Reset</button>\n    </div>\n  );\n}\nexport default Counter;"
        },
        {
          "label": "src/components/TaskManager.jsx",
          "lang": "jsx",
          "code": "import { useState } from 'react';\n\nfunction TaskManager() {\n  const [tasks, setTasks] = useState([\n    { id: 1, title: 'Review pull request', done: false },\n    { id: 2, title: 'Update employee docs', done: true },\n  ]);\n  const [title, setTitle] = useState('');\n\n  const addTask = (e) => {\n    e.preventDefault();\n    if (!title.trim()) return;\n    setTasks([...tasks, { id: Date.now(), title: title.trim(), done: false }]);\n    setTitle('');\n  };\n\n  const toggleTask = (id) =>\n    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));\n\n  const deleteTask = (id) =>\n    setTasks(tasks.filter((t) => t.id !== id));\n\n  const openCount = tasks.filter((t) => !t.done).length;\n\n  return (\n    <section>\n      <h2>Tasks ({openCount} open)</h2>\n      <form onSubmit={addTask}>\n        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder=\"New task...\" />\n        <button type=\"submit\">Add</button>\n      </form>\n      <ul>\n        {tasks.map((t) => (\n          <li key={t.id}>\n            <label>\n              <input type=\"checkbox\" checked={t.done} onChange={() => toggleTask(t.id)} />\n              <span>{t.title}</span>\n            </label>\n            <button onClick={() => deleteTask(t.id)}>Delete</button>\n          </li>\n        ))}\n      </ul>\n    </section>\n  );\n}\nexport default TaskManager;"
        },
        {
          "label": "src/pages/Tasks.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: Counter keeps one number. Each button passes a function to setCount, so the new value is computed from the latest count.",
        "Step 2: Two Counter components have separate state. Changing one does not affect the other.",
        "Step 3: addTask prevents the page from reloading, ignores empty text, and creates a new array with the spread operator.",
        "Step 4: toggleTask uses map to return a new object only for the matching item. The other items are unchanged.",
        "Step 5: deleteTask uses filter to keep every item except the one removed.",
        "Step 6: The open-task count is calculated during rendering, so it never falls out of step with the list."
      ]
    },
    "expectedOutput": "Two counters, one starting at 0 with steps of 1, one with steps of 5. The task list starts with two tasks. Typing a title and pressing Add appends it. Ticking a checkbox marks the task done. Delete removes it. The open-task count updates each time.",
    "realWorldApplication": "A shopping cart stores quantities in state; each plus or minus click creates a new cart. A ticket system adds, edits and closes items the same way. The pattern in TaskManager is the foundation for the employee CRUD features later in the course.",
    "exercises": {
      "handsOnTask": "Add an Edit button to each task. When it is clicked, the title turns into an input. Saving the input replaces the title in the array with a new object.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Leave Balance calculator: a number of days taken and a total allowance in state, with buttons to add or remove one day. Never let the balance go below zero or above the allowance."
        },
        {
          "type": "text",
          "text": "Complete solution for the Leave Balance calculator. Create src/components/LeaveBalance.jsx and render it on the Tasks page."
        },
        {
          "type": "box",
          "label": "src/components/LeaveBalance.jsx",
          "lang": "jsx",
          "code": "import { useState } from 'react';\n\nfunction LeaveBalance({ allowance = 12 }) {\n  const [taken, setTaken] = useState(2);\n  const addDay = () => setTaken((d) => Math.min(allowance, d + 1));\n  const removeDay = () => setTaken((d) => Math.max(0, d - 1));\n\n  return (\n    <div>\n      <p>Remaining: {allowance - taken} of {allowance} days</p>\n      <button onClick={removeDay} disabled={taken === 0}>-1 Day</button>\n      <button onClick={addDay} disabled={taken === allowance}>+1 Day</button>\n    </div>\n  );\n}\nexport default LeaveBalance;"
        },
        {
          "type": "text",
          "text": "Explanation: Math.min and Math.max keep the value inside its limits even when the user clicks very quickly. The disabled attributes make the limits visible to the user as well."
        }
      ],
      "interviewQuestions": [
        "What does useState return?",
        "Why does count = count + 1 not update the screen?",
        "When should you use the function form of a state setter?",
        "How do you remove an item from an array in state without mutation?",
        "Why does each list item need a key?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: A toggle that shows or hides text",
          "lang": "jsx",
          "code": "const [visible, setVisible] = useState(true);\nreturn (\n  <>\n    <button onClick={() => setVisible((v) => !v)}>{visible ? 'Hide' : 'Show'}</button>\n    {visible && <p>Secret details</p>}\n  </>\n);"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Remove the last item from an array in state",
          "lang": "jsx",
          "code": "const removeLast = () => setItems((prev) => prev.slice(0, -1));"
        },
        {
          "type": "explanation",
          "text": "Explanation: both exercises return new arrays instead of changing the state in place."
        }
      ],
      "dailyAssignment": "Complete the Edit feature for tasks and the Leave Balance calculator. Write one sentence explaining why each update creates a new array or object."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Screen does not update after a change",
          "cause": "Mutating the array with push",
          "fix": "Use [...list, item] or the filter and map helpers"
        },
        {
          "problem": "Count increases by one when clicked fast",
          "cause": "Using count + 1 several times",
          "fix": "Use the function form setCount(c => c + 1)"
        },
        {
          "problem": "Hook error: invalid hook call",
          "cause": "useState called in a function that is not a component",
          "fix": "Move the call to the top of a component function"
        },
        {
          "problem": "Duplicate key warning",
          "cause": "Two tasks with the same id",
          "fix": "Generate ids that never repeat"
        },
        {
          "problem": "Input does not change",
          "cause": "Missing value or onChange",
          "fix": "Bind value to state and update it in onChange"
        }
      ],
      "notes": [],
      "solveIndependently": [
        "Log the state after each update to see what was stored: console.log(tasks). Remember that the log shows the old value inside the same click handler.",
        "Check that every state update creates a new array or object.",
        "Read the warning about keys and add a unique id to each list item."
      ]
    },
    "checklist": [
      "I can declare state with useState.",
      "I can update state with a setter and the function form.",
      "I can add, toggle and delete items without mutation.",
      "I know why two components keep separate state.",
      "I can explain why the screen redraws after a change."
    ]
  },
  {
    "day": 6,
    "title": "Event Handling, Login Panel and Conditional Dashboard Sections",
    "week": "Week 1 · React Fundamentals",
    "weekNumber": 1,
    "plannedDate": "2027-01-05",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Login screens, role-based menus and password fields exist in nearly every business application. A junior developer is often asked to fix a login message, hide a menu item for guests, or make a password field reveal its text. These tasks depend on events and conditional rendering.",
    "learningObjectives": [
      "How React events such as onClick, onChange and onSubmit work.",
      "How to build a login and logout interface that changes with state.",
      "How to create a show and hide password field.",
      "How to display different dashboard sections depending on the user role."
    ],
    "theory": [
      "React events use camelCase names and receive a synthetic event object. You pass a function reference: onClick={handleClick}. Calling it immediately in JSX would run it during rendering.",
      "Conditional rendering chooses what appears. A ternary chooses between two elements. The && operator shows one element only when the condition is true. An early return can stop a component before it builds the rest of its JSX."
    ],
    "syntaxRules": [
      "onClick={handleClick} passes the function; onClick={handleClick()} calls it too early.",
      "Use arrow functions when you need an argument: onClick={() => remove(id)}.",
      "Use e.target.value for text inputs and e.target.checked for checkboxes.",
      "Use a boolean on the left of &&, for example {items.length > 0 && <List />}.",
      "Use type=\"password\" to hide text; change the type to \"text\" to show it."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Click handler with an argument",
        "lang": "jsx",
        "code": "<button onClick={() => removeItem(item.id)}>Remove</button>"
      },
      {
        "label": "Example 2: Show and hide with the ternary",
        "lang": "jsx",
        "code": "<input type={visible ? 'text' : 'password'} />\n<button type=\"button\" onClick={() => setVisible((v) => !v)}>\n  {visible ? 'Hide' : 'Show'}\n</button>"
      },
      {
        "label": "Example 3: Early return for a logged-out state",
        "lang": "jsx",
        "code": "if (user) {\n  return (\n    <div>\n      <p>Welcome, {user}</p>\n      <button onClick={() => setUser(null)}>Log out</button>\n    </div>\n  );\n}"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create src/components/PasswordField.jsx, src/components/LoginPanel.jsx and src/pages/Login.jsx. These files are used in the Week 1 project and reused on Day 19.",
      "files": [
        {
          "label": "src/components/PasswordField.jsx",
          "lang": "jsx",
          "code": "import { useState } from 'react';\n\nfunction PasswordField({ value, onChange, label = 'Password' }) {\n  const [visible, setVisible] = useState(false);\n  return (\n    <div>\n      <label>{label}</label>\n      <input type={visible ? 'text' : 'password'} value={value} onChange={onChange} />\n      <button type=\"button\" onClick={() => setVisible((v) => !v)}>\n        {visible ? 'Hide' : 'Show'}\n      </button>\n    </div>\n  );\n}\nexport default PasswordField;"
        },
        {
          "label": "src/components/LoginPanel.jsx",
          "lang": "jsx",
          "code": "import { useState } from 'react';\nimport PasswordField from './PasswordField.jsx';\n\nfunction LoginPanel() {\n  const [email, setEmail] = useState('');\n  const [password, setPassword] = useState('');\n  const [user, setUser] = useState(null);\n  const [error, setError] = useState('');\n\n  const handleLogin = (e) => {\n    e.preventDefault();\n    if (!email.includes('@') || password.length < 6) {\n      setError('Enter a valid email and at least 6 characters.');\n      return;\n    }\n    setError('');\n    setUser(email);\n  };\n\n  if (user) {\n    return (\n      <div className=\"card\">\n        <h2>Welcome, {user}</h2>\n        <button onClick={() => setUser(null)}>Log out</button>\n      </div>\n    );\n  }\n\n  return (\n    <form className=\"card\" onSubmit={handleLogin}>\n      {error && <p className=\"error\">{error}</p>}\n      <input type=\"email\" value={email} onChange={(e) => setEmail(e.target.value)} placeholder=\"Email\" />\n      <PasswordField value={password} onChange={(e) => setPassword(e.target.value)} />\n      <button type=\"submit\">Sign in</button>\n    </form>\n  );\n}\nexport default LoginPanel;"
        },
        {
          "label": "src/pages/Login.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "Add to src/App.css",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: PasswordField keeps its own visible state. Clicking the button flips the type between password and text.",
        "Step 2: LoginPanel stores email, password, the signed-in user and an error message. Each input is connected to its state.",
        "Step 3: handleLogin calls e.preventDefault() to stop the page reloading, checks the values, and either sets an error or sets the user.",
        "Step 4: The early return if (user) shows the logged-in view. The form is returned only when there is no user.",
        "Step 5: {error && <p>} shows the message only when error is not an empty string."
      ]
    },
    "expectedOutput": "A sign-in card with email and password fields. A Show button reveals the password. Submitting an invalid form shows a red message. A valid email and a password of six characters or more replaces the form with Welcome and a Log out button.",
    "realWorldApplication": "Banking portals, hospital systems and HR tools all show a login form with an error message and a show- password toggle. After sign-in they show different menus for managers and staff. The same conditional rendering pattern drives both.",
    "exercises": {
      "handsOnTask": "Add a Confirm password field using PasswordField. Show an error when the two passwords differ. Show the error only after the user has typed something in the confirm field.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a role-based dashboard menu. Given a role variable with the values admin, manager or staff, show different link lists in Sidebar. Admin sees Settings and Reports, manager sees Reports, staff sees only Dashboard. Use conditional rendering, not separate files."
        },
        {
          "type": "text",
          "text": "Complete solution: a sidebar whose links depend on the role. Create src/components/RoleSidebar.jsx. Pass the role from the parent, so the component stays reusable."
        },
        {
          "type": "box",
          "label": "src/components/RoleSidebar.jsx",
          "lang": "jsx",
          "code": "const MENU_BY_ROLE = {\n  admin: ['Dashboard', 'Employees', 'Reports', 'Settings'],\n  manager: ['Dashboard', 'Employees', 'Reports'],\n  staff: ['Dashboard'],\n};\n\nfunction RoleSidebar({ role }) {\n  const links = MENU_BY_ROLE[role] ?? [];\n  return (\n    <aside>\n      {links.map((label) => (\n        <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>\n      ))}\n    </aside>\n  );\n}\nexport default RoleSidebar;"
        },
        {
          "type": "text",
          "text": "Explanation: the menu is data, so adding a role means editing one object. The ?? operator gives an empty list for an unknown role. Hiding links here is only a display choice; Day 23 explains why the server must still check permissions."
        }
      ],
      "interviewQuestions": [
        "What is the difference between onClick={handle} and onClick={handle()}?",
        "How do you prevent a form from refreshing the page?",
        "When would you use an early return in a component?",
        "What does {count && <p>} display when count is zero, and why?",
        "How do you show or hide a password in React?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: A button that changes its label on each click",
          "lang": "jsx",
          "code": "const [active, setActive] = useState(false);\nreturn <button onClick={() => setActive((a) => !a)}>{active ? 'Following' : 'Follow'}</button>;"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Show a warning only when the field is empty",
          "lang": "jsx",
          "code": "{name.trim() === '' && <p className=\"warn\">Name cannot be empty</p>}"
        },
        {
          "type": "explanation",
          "text": "Explanation: the comparison returns true or false, so && displays the element only in the empty case."
        }
      ],
      "dailyAssignment": "Finish the confirm-password task and the role-based sidebar mini-project. Test both logged-in and logged- out states in the browser."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Action runs on page load",
          "cause": "onClick={handleLogout()}",
          "fix": "Pass the function: onClick={handleLogout}"
        },
        {
          "problem": "Page reloads on submit",
          "cause": "No e.preventDefault()",
          "fix": "Call e.preventDefault() first in the handler"
        },
        {
          "problem": "Shows 0 on screen",
          "cause": "{items.length && <List />} with zero items",
          "fix": "Use items.length > 0 &&"
        },
        {
          "problem": "Password stays hidden",
          "cause": "Type not changed",
          "fix": "Use type={visible ? 'text' : 'password'}"
        },
        {
          "problem": "Input will not type",
          "cause": "value set but onChange missing",
          "fix": "Add onChange that updates state"
        }
      ],
      "notes": [],
      "solveIndependently": [
        "Add console.log inside each handler to confirm that it runs when you click.",
        "Print the values in state with console.log to check the data before the check.",
        "Test each branch of the conditional by changing the initial state value to true or false."
      ]
    },
    "checklist": [
      "I can attach a handler with onClick and onChange.",
      "I can call e.preventDefault() in a submit handler.",
      "I can show two alternatives with a ternary.",
      "I can show or hide an element with &&.",
      "I can use an early return for a special state."
    ]
  },
  {
    "day": 7,
    "title": "Lists, map(), filter(), Keys and the Employee Table",
    "week": "Week 1 · React Fundamentals",
    "weekNumber": 1,
    "plannedDate": "2027-01-06",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Employee lists, order tables, invoice rows and message threads are arrays rendered with map(). Filtering and deleting rows are daily tasks in company software. A list with missing or unstable keys causes bugs that look like typed text appearing in the wrong row, which teams find hard to trace.",
    "learningObjectives": [
      "How to turn an array into a list of elements with map().",
      "How to filter an array by department or by search text.",
      "Why every list item needs a stable key.",
      "How to build a dynamic table and delete individual records."
    ],
    "theory": [
      "map() creates one new value for each item in an array. In React the value is usually a JSX element, so the result is an array of elements that React draws. filter() returns a new array with the items that pass a test. Neither method changes the original array.",
      "A key is a stable identifier that lets React match items between renders. Use an id from the data. Array indexes break when items are added, removed or sorted, because each item then gets a different index."
    ],
    "syntaxRules": [
      "Return JSX from map with parentheses: items.map((item) => (<li key={item.id}>...</li>)).",
      "Put the key on the outermost element returned by the callback.",
      "Do not use Math.random() or Date.now() for keys.",
      "Compute the filtered list once, in a variable, before the return.",
      "Sort a copy: [...list].sort(...), never list.sort(...)."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A simple list with map",
        "lang": "jsx",
        "code": "<ul>\n  {skills.map((skill) => (\n    <li key={skill}>{skill}</li>\n  ))}\n</ul>"
      },
      {
        "label": "Example 2: Filtering by department",
        "lang": "jsx",
        "code": "const visible = employees.filter((emp) => dept === 'All' || emp.department === dept);"
      },
      {
        "label": "Example 3: Removing one item by id",
        "lang": "jsx",
        "code": "const removeEmployee = (id) => setRows((prev) => prev.filter((row) => row.id !== id));"
      },
      {
        "label": "Example 4: Wrong key versus right key",
        "lang": "jsx",
        "code": "// Wrong: index changes when rows are deleted or sorted\n{rows.map((row, index) => <tr key={index}>...</tr>)}\n// Right: stable id from data\n{rows.map((row) => <tr key={row.id}>...</tr>)}"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create src/components/EmployeeTable.jsx and use the employees data from Day 4. The table filters by department and deletes rows. Replace the Employees page content with this table.",
      "files": [
        {
          "label": "src/components/EmployeeTable.jsx",
          "lang": "jsx",
          "code": "import { useState } from 'react';\nimport { employees } from '../data/employees';\n\nfunction EmployeeTable() {\n  const [rows, setRows] = useState(employees);\n  const [dept, setDept] = useState('All');\n  const [search, setSearch] = useState('');\n\n  const departments = ['All', ...new Set(employees.map((e) => e.department))];\n  const visible = rows\n    .filter((r) => dept === 'All' || r.department === dept)\n    .filter((r) => r.name.toLowerCase().includes(search.toLowerCase()));\n\n  const removeEmployee = (id) => setRows((prev) => prev.filter((r) => r.id !== id));\n\n  return (\n    <div>\n      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder=\"Search...\" />\n      <select value={dept} onChange={(e) => setDept(e.target.value)}>\n        {departments.map((d) => <option key={d} value={d}>{d}</option>)}\n      </select>\n      <p>{visible.length} employees shown</p>\n      {visible.length === 0 ? <p>No matching employees.</p> : (\n        <table>\n          <tbody>\n            {visible.map((r) => (\n              <tr key={r.id}>\n                <td>{r.name}</td><td>{r.role ?? 'Role not set'}</td><td>{r.department}</td>\n                <td><button onClick={() => removeEmployee(r.id)}>Delete</button></td>\n              </tr>\n            ))}\n          </tbody>\n        </table>\n      )}\n    </div>\n  );\n}\nexport default EmployeeTable;"
        },
        {
          "label": "src/pages/Employees.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "Add to src/App.css",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: The rows state starts from the seed data. Deleting changes the state, not the imported file.",
        "Step 2: visible is derived during rendering: first by department, then by search text. No extra state is needed.",
        "Step 3: The department options come from map(); each option has a key.",
        "Step 4: The table rows come from visible.map(). Each row uses the employee id as its key.",
        "Step 5: removeEmployee uses filter to create a new array without the deleted record.",
        "Step 6: The empty-state message appears when no rows match, so the user knows the filter is working."
      ]
    },
    "expectedOutput": "A toolbar with a search box and a department list. The table shows every employee with name, role, department and status. Choosing Engineering shows two rows. Typing a letter narrows the table. Delete removes a row immediately; the count line updates each time.",
    "realWorldApplication": "Every admin table in a company product, from user lists to invoice lists, has search, a department or status filter and row actions. The pipeline in this lesson, filter then map then action, is the same one used in production code.",
    "exercises": {
      "handsOnTask": "Add a Status filter with the options All, Active and Inactive. Combine it with the department and search filters so that all three work together.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Products table with at least eight rows. Include a search box, a category filter, a Sort by price button that sorts a copy of the array, and a Delete action. Use unique ids for keys."
        },
        {
          "type": "box",
          "label": "Sorting a copy correctly",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Complete solution: a Products table with search, category filter, sort by price and delete. Create src/components/ProductTable.jsx."
        },
        {
          "type": "box",
          "label": "src/components/ProductTable.jsx",
          "lang": "jsx",
          "code": "const sorted = visible.slice().sort((a, b) => (asc ? a.price - b.price : b.price - a.price));"
        },
        {
          "type": "text",
          "text": "Explanation: slice() makes a copy before sort(), so the state array is never reordered. The filters and sort run during rendering, which means every control stays in sync with the table without extra state."
        }
      ],
      "interviewQuestions": [
        "What does map() return?",
        "Why does filter() not change the original array?",
        "Why should keys not be array indexes in a list that can change?",
        "How would you filter by two conditions at once?",
        "How do you sort an array in state without changing it?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Show only the numbers greater than 10",
          "lang": "jsx",
          "code": "const nums = [4, 12, 8, 25, 19];\nreturn <ul>{nums.filter((n) => n > 10).map((n) => <li key={n}>{n}</li>)}</ul>;"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Render a list of product names with keys",
          "lang": "jsx",
          "code": "{products.map((p) => <li key={p.id}>{p.name}</li>)}"
        },
        {
          "type": "explanation",
          "text": "Explanation: both exercises use the data id for the key and never change the input array."
        }
      ],
      "dailyAssignment": "Complete the Status filter and the Products table mini-project. Record which filter combinations you tested and what results you expected before testing."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Warning: each child should have a unique key",
          "cause": "Missing key on the element returned by map",
          "fix": "Add key={item.id} to the outermost element"
        },
        {
          "problem": "Deleted row comes back after refresh",
          "cause": "Deleting from a copy that is never saved",
          "fix": "Expected in this lesson; saving to storage is covered on Day 16"
        },
        {
          "problem": "Wrong row deleted",
          "cause": "Using the index as key or as the id",
          "fix": "Use the item id in filter"
        },
        {
          "problem": "Original array changed after sorting",
          "cause": "Calling sort on the state array",
          "fix": "Sort [...array] instead"
        },
        {
          "problem": "Table is empty but data exists",
          "cause": "Filter condition uses the wrong field",
          "fix": "Print the field values with console.log"
        }
      ],
      "notes": [],
      "solveIndependently": [
        "Print the array before and after each filter with console.log to find which step removes the rows.",
        "Check that every list item has a unique key from the data.",
        "Check the spelling of property names: department in the data must match department in the filter."
      ]
    },
    "checklist": [
      "I can render a list with map().",
      "I can filter with a condition and keep the original array.",
      "I can choose a stable key from the data.",
      "I can build a table with search, filter and delete.",
      "I can explain why derived lists are computed during rendering."
    ]
  },
  {
    "day": 8,
    "title": "useEffect: Fetching Employees, Dependencies and Loading States",
    "week": "Week 2 · React Core Development",
    "weekNumber": 2,
    "plannedDate": "2027-01-07",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Every company dashboard loads data from an API: employee lists, order status, sales numbers. Developers must start the request at the right time, show a loading message, handle failures and avoid calling the server thousands of times. Mistakes here cause slow pages and server bills.",
    "learningObjectives": [
      "How useEffect runs code after React draws the screen, for example to fetch data.",
      "How the dependency array controls when an effect runs.",
      "How to show loading and error states while data arrives.",
      "How to avoid repeated API calls."
    ],
    "theory": [
      "useEffect(setup, dependencies) runs setup after the component appears on screen. It is for work outside React: network requests, timers, subscriptions and the document title.",
      "The dependency array decides when setup runs again. An empty array means once after the first render. A list of values means again whenever one of them changes. No array means after every render, which is almost always a mistake for requests."
    ],
    "syntaxRules": [
      "Import the Hook: import { useEffect, useState } from 'react';.",
      "Do not make the effect function itself async. Create an async function inside it and call it.",
      "Keep a status value such as loading, success or error, rather than several booleans.",
      "Include every value used inside the effect in the dependency array.",
      "Return a cleanup function when the effect starts something that must stop (Day 9)."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Run once on mount",
        "lang": "jsx",
        "code": "useEffect(() => {\n  console.log('Component mounted');\n}, []);"
      },
      {
        "label": "Example 2: Run again when a value changes",
        "lang": "jsx",
        "code": "useEffect(() => {\n  document.title = `Results: ${count}`;\n}, [count]);"
      },
      {
        "label": "Example 3: Wrong: setting state in an effect with no dependencies",
        "lang": "jsx",
        "code": "// Infinite loop! Missing [] causes fetch + setState on every render.\nuseEffect(() => {\n  fetch('/api/users').then((r) => r.json()).then(setUsers);\n});"
      },
      {
        "label": "Example 4: A component that reloads when its id prop changes",
        "lang": "jsx",
        "code": "useEffect(() => {\n  let ignore = false;\n  fetch(`https://jsonplaceholder.typicode.com/users/${id}`)\n    .then((r) => r.json())\n    .then((data) => { if (!ignore) setUser(data); });\n  return () => { ignore = true; };\n}, [id]);"
      }
    ],
    "practicalNotes": [
      "Explanation: id is in the dependency array, so a new id starts a new request. The ignore flag prevents a slow old response from overwriting the newer name."
    ],
    "codeExamples": {
      "intro": "Replace src/pages/Employees.jsx with a directory that loads its data from a public test API. The API is https://jsonplaceholder.typicode.com/users and needs no key.",
      "files": [
        {
          "label": "src/components/EmployeeDirectory.jsx",
          "lang": "jsx",
          "code": "import { useEffect, useState } from 'react';\n\nfunction EmployeeDirectory() {\n  const [status, setStatus] = useState('loading');\n  const [people, setPeople] = useState([]);\n  const [search, setSearch] = useState('');\n  const [attempt, setAttempt] = useState(1);\n\n  useEffect(() => {\n    const controller = new AbortController();\n    setStatus('loading');\n    fetch('https://jsonplaceholder.typicode.com/users', { signal: controller.signal })\n      .then((res) => { if (!res.ok) throw new Error('Failed'); return res.json(); })\n      .then((data) => { setPeople(data); setStatus('success'); })\n      .catch((err) => { if (err.name !== 'AbortError') setStatus('error'); });\n    return () => controller.abort();\n  }, [attempt]);\n\n  if (status === 'loading') return <p>Loading employees...</p>;\n  if (status === 'error') return <button onClick={() => setAttempt((a) => a + 1)}>Try again</button>;\n\n  const visible = people.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));\n  return (\n    <div>\n      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder=\"Filter loaded list\" />\n      <ul>{visible.map((p) => <li key={p.id}>{p.name} — {p.company.name}</li>)}</ul>\n    </div>\n  );\n}\nexport default EmployeeDirectory;"
        },
        {
          "label": "src/pages/Employees.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "Add to src/App.css",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: The status starts as loading, so the user sees a message immediately.",
        "Step 2: The effect runs after the first render because its dependency is attempt, which starts at 1.",
        "Step 3: AbortController lets the cleanup cancel a request that is no longer needed.",
        "Step 4: The search box filters the people array that is already loaded. Typing does not start a new request, because search is not in the dependency array.",
        "Step 5: Clicking Try again changes attempt. React sees a changed dependency and runs the effect again."
      ]
    },
    "expectedOutput": "First the text Loading employees... appears, then a counter line and a list of ten people with their company names. Typing in the search box narrows the list without any network activity. Blocking the API in DevTools (Network tab, Offline) shows the error message with a Try again button.",
    "realWorldApplication": "A sales dashboard loads the month totals once when the page opens, then filters them in the browser when a manager chooses a region. Loading once and filtering locally keeps the server quiet and the page fast.",
    "exercises": {
      "handsOnTask": "Add a Department filter that uses the company name from the data. Confirm in the Network tab that choosing a filter does not send a new request.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Post Viewer: fetch https://jsonplaceholder.typicode.com/posts?_limit=5 in an effect. Show loading, error and success states, and a button that loads five more posts by changing a page number in the dependency array."
        },
        {
          "type": "box",
          "label": "src/components/PostViewer.jsx (solution outline)",
          "lang": "jsx",
          "code": ""
        }
      ],
      "interviewQuestions": [
        "When does useEffect run compared with rendering?",
        "What happens if you omit the dependency array?",
        "Why can you not make the effect callback async?",
        "How do you avoid fetching data on every keystroke?",
        "Why should a fetch in an effect have error handling?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Set the document title once when the page opens",
          "lang": "jsx",
          "code": "useEffect(() => {\n  document.title = 'EmployeeHub';\n}, []);"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Show a loading message while data is missing",
          "lang": "jsx",
          "code": "if (!data) return <p>Loading...</p>;"
        },
        {
          "type": "explanation",
          "text": "Explanation: exercise 1 runs once because the array is empty; exercise 2 shows the loading state before the list exists."
        }
      ],
      "dailyAssignment": "Complete the department-filter task and the Post Viewer. Write down how many requests you saw in the Network tab for each action."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Infinite loop of requests",
          "cause": "Effect sets state and has no dependency array",
          "fix": "Add the array and set state only for a real change"
        },
        {
          "problem": "Request runs on every keystroke",
          "cause": "Search value listed as a dependency",
          "fix": "Filter loaded data in the browser instead"
        },
        {
          "problem": "Old data appears after a quick change",
          "cause": "Earlier response arrives last",
          "fix": "Abort the request in the cleanup"
        },
        {
          "problem": "Warning about a missing dependency",
          "cause": "A value used in the effect is not listed",
          "fix": "Add it, or move the value inside the effect"
        },
        {
          "problem": "Nothing happens on load",
          "cause": "Effect has no body or array is wrong",
          "fix": "Check that the effect calls fetch"
        }
      ],
      "notes": [
        "Wrong: the request runs on every keystroke",
        "Right: fetch once, filter the loaded array"
      ],
      "solveIndependently": [
        "Open the Network tab and check how many requests appear. One request on load is correct; many requests mean a dependency problem.",
        "Put console.log('effect ran') inside the effect to see how often it runs.",
        "Check the status code and the response body in DevTools before blaming the code."
      ]
    },
    "checklist": [
      "I can choose the right dependency array for an effect.",
      "I can fetch data in an effect and store it in state.",
      "I show loading and error states.",
      "I can cancel a request in the cleanup.",
      "I can explain why filtering loaded data needs no new request."
    ]
  },
  {
    "day": 9,
    "title": "Effect Cleanup: Timers, Event Listeners and Avoiding Memory Leaks",
    "week": "Week 2 · React Core Development",
    "weekNumber": 2,
    "plannedDate": "2027-01-08",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Dashboards refresh every few seconds, chat screens listen for messages, and layouts react to window resizing. If these listeners are never removed, the page becomes slower each time a user opens and closes a panel. Companies look for developers who clean up what they start.",
    "learningObjectives": [
      "How to start a timer or listener in an effect and stop it in the cleanup.",
      "How React Strict Mode helps you find missing cleanups.",
      "How to build a live clock and a window-size indicator.",
      "How to recognise a memory leak in the browser."
    ],
    "theory": [
      "An effect may return a function. React calls it before the effect runs again and when the component is removed from the screen. This cleanup is the place to call clearInterval, removeEventListener or abort.",
      "In development, Strict Mode mounts, unmounts and mounts components again. If something breaks on the second mount, the cleanup is missing or incomplete."
    ],
    "syntaxRules": [
      "Return the cleanup as an arrow function: return () => clearInterval(id);.",
      "The same function reference must be used to add and remove a listener.",
      "Store timer ids in the effect scope, not in a global variable.",
      "Return nothing when no cleanup is needed."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Interval with cleanup",
        "lang": "jsx",
        "code": "useEffect(() => {\n  const id = setInterval(() => setNow(new Date()), 1000);\n  return () => clearInterval(id);\n}, []);"
      },
      {
        "label": "Example 2: Window listener with cleanup",
        "lang": "jsx",
        "code": "useEffect(() => {\n  const onResize = () => setWidth(window.innerWidth);\n  window.addEventListener('resize', onResize);\n  return () => window.removeEventListener('resize', onResize);\n}, []);"
      },
      {
        "label": "Example 3: Timeout that clears when the component unmounts",
        "lang": "jsx",
        "code": "useEffect(() => {\n  const id = setTimeout(() => setVisible(false), 3000);\n  return () => clearTimeout(id);\n}, []);"
      },
      {
        "label": "Example 4: Closing a panel with the Escape key",
        "lang": "jsx",
        "code": "useEffect(() => {\n  const onKey = (e) => { if (e.key === 'Escape') onClose(); };\n  window.addEventListener('keydown', onKey);\n  return () => window.removeEventListener('keydown', onKey);\n}, [onClose]);"
      }
    ],
    "practicalNotes": [
      "Explanation: the listener exists only while the panel is shown. Removing it on unmount stops the page from reacting to keys after the panel has gone."
    ],
    "codeExamples": {
      "intro": "Create src/components/LiveClock.jsx and src/components/WindowSize.jsx. Add a Show or Hide button to the Dashboard so you can unmount them and watch the cleanup.",
      "files": [
        {
          "label": "src/components/LiveClock.jsx",
          "lang": "jsx",
          "code": "import { useEffect, useState } from 'react';\n\nfunction LiveClock() {\n  const [now, setNow] = useState(new Date());\n  useEffect(() => {\n    console.log('Clock started');\n    const id = setInterval(() => setNow(new Date()), 1000);\n    return () => { clearInterval(id); console.log('Clock stopped'); };\n  }, []);\n  return <p>Time: {now.toLocaleTimeString()}</p>;\n}\nexport default LiveClock;"
        },
        {
          "label": "src/components/WindowSize.jsx",
          "lang": "jsx",
          "code": "import { useEffect, useState } from 'react';\n\nfunction WindowSize() {\n  const [width, setWidth] = useState(window.innerWidth);\n  useEffect(() => {\n    function handleResize() { setWidth(window.innerWidth); }\n    window.addEventListener('resize', handleResize);\n    return () => window.removeEventListener('resize', handleResize);\n  }, []);\n  return <p>Window width: {width}px</p>;\n}\nexport default WindowSize;"
        },
        {
          "label": "src/pages/Dashboard.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: LiveClock starts an interval once. The cleanup stops it.",
        "Step 2: The console messages show when the clock starts and stops, so you can see the cleanup run.",
        "Step 3: WindowSize adds a listener with a named function, so removeEventListener receives the same reference.",
        "Step 4: The Hide button removes the widgets from the page. React runs their cleanup functions.",
        "Step 5: Without the cleanup, the interval would keep running and calling setNow on a component that no longer exists."
      ]
    },
    "expectedOutput": "A live clock that ticks every second and a width line that updates when you resize the window. Clicking Hide removes both widgets; the console shows Clock stopped. Clicking Show starts the clock again and logs Clock started.",
    "realWorldApplication": "A stock-price widget subscribes to a live feed when it appears and unsubscribes when the user closes it. Without the unsubscribe, prices keep arriving and memory grows on every page visit.",
    "exercises": {
      "handsOnTask": "Add a Notification component that shows a message and hides itself after three seconds using setTimeout. Clear the timer in the cleanup so that closing the page early does not change state.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Toast message: a component that receives a message prop and hides after three seconds. Use an effect with a timer and its cleanup. Show the toast when the user saves a task in TaskManager."
        },
        {
          "type": "box",
          "label": "src/components/Toast.jsx (solution)",
          "lang": "jsx",
          "code": "import { useEffect } from 'react';\n\nfunction Toast({ message, onDone }) {\n  useEffect(() => {\n    const id = setTimeout(onDone, 3000);\n    return () => clearTimeout(id);\n  }, [message, onDone]);\n  return <div className=\"toast\">{message}</div>;\n}\nexport default Toast;"
        }
      ],
      "interviewQuestions": [
        "What is an effect cleanup and when does React run it?",
        "Why does Strict Mode run effects twice in development?",
        "How do you remove an event listener correctly?",
        "What is a memory leak in a React component?",
        "Why is a timer id stored inside the effect?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Count seconds since mount and stop on unmount",
          "lang": "jsx",
          "code": "useEffect(() => {\n  const id = setInterval(() => setSeconds((s) => s + 1), 1000);\n  return () => clearInterval(id);\n}, []);"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Listen for the Escape key",
          "lang": "jsx",
          "code": "useEffect(() => {\n  const handleKey = (e) => { if (e.key === 'Escape') close(); };\n  window.addEventListener('keydown', handleKey);\n  return () => window.removeEventListener('keydown', handleKey);\n}, [close]);"
        },
        {
          "type": "explanation",
          "text": "Explanation: each listener is removed with the same reference that was added."
        }
      ],
      "dailyAssignment": "Add the Toast to TaskManager and a Notification component with a timer. Hide and show the live widgets 10 times and confirm the console logs match."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Clock keeps ticking after hide",
          "cause": "No cleanup returned",
          "fix": "Return () => clearInterval(id)"
        },
        {
          "problem": "Listener fires twice",
          "cause": "Listener added on every render without a dependency array",
          "fix": "Add [] and remove in cleanup"
        },
        {
          "problem": "Cannot remove listener",
          "cause": "Different function reference used",
          "fix": "Store the handler in a named function"
        },
        {
          "problem": "Warning: state update on unmounted component",
          "cause": "Timer fires after unmount in older React",
          "fix": "Clear the timer in cleanup"
        },
        {
          "problem": "Toast never disappears",
          "cause": "Timer cleared too early or duration missing",
          "fix": "Check dependencies and duration value"
        },
        {
          "problem": "Exercise",
          "cause": "1:",
          "fix": "Count seconds since mount and stop on unmount"
        },
        {
          "problem": "Exercise",
          "cause": "2:",
          "fix": "Listen for the Escape key"
        }
      ],
      "notes": [
        "Wrong: a new listener is added on every render",
        "Right: add once in an effect and remove in the cleanup"
      ],
      "solveIndependently": [
        "Add console.log in the setup and in the cleanup. Every start should have a matching stop.",
        "Hide and show the component repeatedly and count the logs.",
        "Check the Performance or Memory tab in DevTools if the page feels slower over time."
      ]
    },
    "checklist": [
      "I return a cleanup from every effect that starts a timer or listener.",
      "I use the same function reference to add and remove a listener.",
      "I can see cleanup logs in the console.",
      "I know what a memory leak is and how to avoid it."
    ]
  },
  {
    "day": 10,
    "title": "Forms and Controlled Components: Employee Registration",
    "week": "Week 2 · React Core Development",
    "weekNumber": 2,
    "plannedDate": "2027-01-09",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Registration, onboarding, leave requests and checkout are forms. Companies need every value to be known to the code before it is sent to the server, so that validation, formatting and submission behave consistently. Controlled inputs give developers that control.",
    "learningObjectives": [
      "What a controlled input is and why React state should hold form values.",
      "How to handle text, select, radio and checkbox fields with one change handler.",
      "How to submit a form without reloading the page.",
      "How to build a complete employee registration form."
    ],
    "theory": [
      "A controlled input has its value set from state and updates state in onChange. React is the single source of truth: the screen always shows what the state holds.",
      "An uncontrolled input keeps its value in the browser and is read with a ref. Controlled inputs are the default for application forms, because validation and reset are simple."
    ],
    "syntaxRules": [
      "Always pair value with onChange: <input value={name} onChange={handleChange} />.",
      "Use the name attribute so one handler can update many fields.",
      "For a checkbox use checked and e.target.checked instead of value.",
      "Call e.preventDefault() first in the submit handler.",
      "Use htmlFor on labels in JSX when you connect a label with an input by id."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: One text field controlled by state",
        "lang": "jsx",
        "code": "const [name, setName] = useState('');\n<input value={name} onChange={(e) => setName(e.target.value)} />"
      },
      {
        "label": "Example 2: Several fields with one handler",
        "lang": "jsx",
        "code": "const handleChange = (e) => {\n  const { name, value, type, checked } = e.target;\n  setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));\n};"
      },
      {
        "label": "Example 3: Checkbox and select",
        "lang": "jsx",
        "code": "<select name=\"department\" value={form.department} onChange={handleChange}>\n  <option value=\"Engineering\">Engineering</option>\n  <option value=\"Product\">Product</option>\n</select>\n<input type=\"checkbox\" name=\"agree\" checked={form.agree} onChange={handleChange} />"
      },
      {
        "label": "Example 4: A form that starts with values from a prop (edit mode)",
        "lang": "jsx",
        "code": "<EmployeeForm key={employee.id} initialValues={employee} />"
      }
    ],
    "practicalNotes": [
      "Explanation: the initial value of useState is used only once, so a key is the usual way to reset a form for a different record."
    ],
    "codeExamples": {
      "intro": "Create src/components/RegistrationForm.jsx. It collects the fields an employee record needs and shows a summary after submission. Validation is added on Day 11.",
      "files": [
        {
          "label": "src/components/RegistrationForm.jsx",
          "lang": "jsx",
          "code": "import { useState } from 'react';\n\nconst emptyForm = { name: '', email: '', phone: '', department: 'Engineering', mode: 'Hybrid', agree: false };\n\nfunction RegistrationForm() {\n  const [form, setForm] = useState(emptyForm);\n  const [submitted, setSubmitted] = useState(null);\n\n  const handleChange = (e) => {\n    const { name, value, type, checked } = e.target;\n    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));\n  };\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    setSubmitted(form);\n    setForm(emptyForm);\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input name=\"name\" value={form.name} onChange={handleChange} placeholder=\"Full name\" />\n      <input name=\"email\" value={form.email} onChange={handleChange} placeholder=\"Email\" />\n      <input name=\"phone\" value={form.phone} onChange={handleChange} placeholder=\"Phone\" />\n      <button type=\"submit\">Register</button>\n      {submitted && <div className=\"summary\">Registered: {submitted.name} ({submitted.department})</div>}\n    </form>\n  );\n}\nexport default RegistrationForm;"
        },
        {
          "label": "src/pages/Employees.jsx (add the registration form)",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "Add to src/App.css",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: emptyForm holds the starting values. It is used for the first state and again after submit.",
        "Step 2: One handleChange reads name, value, type and checked from the event target. The computed key [name] updates the matching field.",
        "Step 3: For a checkbox the code stores checked, a boolean. For every other field it stores the text value.",
        "Step 4: handleSubmit calls preventDefault, saves a copy of the form to submitted, and clears the form.",
        "Step 5: The summary appears only when submitted is not null."
      ]
    },
    "expectedOutput": "A registration card with fields for name, email, phone, department, work mode and a policy checkbox. Pressing Register shows a green Registered box with the entered name, email, department and work mode, and the form is cleared.",
    "realWorldApplication": "HR onboarding, leave requests and expense claims all start as controlled forms. The values are checked and sent as one object to the API, which the same pattern supports.",
    "exercises": {
      "handsOnTask": "Add a Start date field of type date and a Manager select with three names. Include both in the submitted summary.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Leave Request form with a leave type select, a start date, an end date, a reason textarea and a submit button. Show the summary with the number of days between the two dates."
        },
        {
          "type": "box",
          "label": "Calculating the number of days (use in the summary)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Complete solution: a Leave Request form. Create src/components/LeaveRequestForm.jsx and show it on the Employees page."
        },
        {
          "type": "box",
          "label": "src/components/LeaveRequestForm.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "interviewQuestions": [
        "What is a controlled component?",
        "Why use one handler for several fields?",
        "What does preventDefault do on a form submit?",
        "How do you handle a checkbox in React?",
        "Why are radio buttons in a group given the same name?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: A controlled search box that shows the text length",
          "lang": "jsx",
          "code": "const [q, setQ] = useState('');\nreturn <><input value={q} onChange={(e) => setQ(e.target.value)} /><span>{q.length} chars</span></>;"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Reset a form after submit",
          "lang": "jsx",
          "code": "const handleSubmit = (e) => { e.preventDefault(); save(form); setForm(emptyForm); };"
        },
        {
          "type": "explanation",
          "text": "Explanation: the input value always comes from state, so setting the state back to emptyForm clears every field."
        }
      ],
      "dailyAssignment": "Complete the Start date and Manager additions and the Leave Request mini-project. Test an empty submission and a full submission."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Input cannot be typed in",
          "cause": "value set but onChange missing",
          "fix": "Add onChange that updates state"
        },
        {
          "problem": "Checkbox does not change",
          "cause": "Used value instead of checked",
          "fix": "Use checked={form.agree} and e.target.checked"
        },
        {
          "problem": "Page reloads on submit",
          "cause": "Missing preventDefault",
          "fix": "Call e.preventDefault() first"
        },
        {
          "problem": "Warning: changing uncontrolled to controlled",
          "cause": "Value undefined at first render",
          "fix": "Start every field with an empty string or false"
        },
        {
          "problem": "Radio buttons all selected",
          "cause": "Different name attributes",
          "fix": "Give all radios in a group the same name"
        }
      ],
      "notes": [
        "Wrong: a controlled input without onChange",
        "Right: value and onChange together"
      ],
      "solveIndependently": [
        "Log the form state after each change with console.log(form).",
        "Check that each name attribute matches a key in emptyForm.",
        "Compare each input type with its value: text, checkbox and radio are handled differently."
      ]
    },
    "checklist": [
      "I can make an input controlled with value and onChange.",
      "I can handle several fields with one function.",
      "I can handle checkbox and radio inputs.",
      "I can prevent page reload and reset a form."
    ]
  },
  {
    "day": 11,
    "title": "Form Validation: Required Fields, Email, Phone and Error Messages",
    "week": "Week 2 · React Core Development",
    "weekNumber": 2,
    "plannedDate": "2027-01-10",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Invalid data costs companies time: wrong emails bounce, phone numbers fail to call, and missing departments break reports. Companies expect the form to guide the user with clear messages and to stop bad data before it reaches the server.",
    "learningObjectives": [
      "How to write validation rules as plain functions.",
      "How to show an error only after a field has been touched or submitted.",
      "How to block submission while errors remain.",
      "How to validate name, email, phone and required fields."
    ],
    "theory": [
      "A validation function receives the values and returns an object of messages. An empty object means the form is valid. Because the errors are calculated from the values, they never disagree with what the user sees.",
      "Show errors at the right time: after the user leaves a field, or after they press submit. Showing every error before the user types is annoying."
    ],
    "syntaxRules": [
      "Use trim() before checking for empty text.",
      "Use a regular expression for a simple email pattern; the server still checks the final value.",
      "Use the touched object to remember which fields the user has left.",
      "Use noValidate on the form to use your own messages instead of the browser bubbles."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Required check",
        "lang": "js",
        "code": "if (!values.name.trim()) errors.name = 'Full name is required';"
      },
      {
        "label": "Example 2: Email pattern",
        "lang": "js",
        "code": "if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(values.email.trim())) errors.email = 'Invalid email';"
      },
      {
        "label": "Example 3: Phone with digits only",
        "lang": "js",
        "code": "const digits = values.phone.replace(/\\D/g, '');\nif (digits.length < 10) errors.phone = 'Enter at least 10 digits';"
      },
      {
        "label": "Example 4: An error summary at the top of the form",
        "lang": "jsx",
        "code": "{submitAttempted && Object.keys(errors).length > 0 && (\n  <ul role=\"alert\">{Object.values(errors).map((msg) => <li key={msg}>{msg}</li>)}</ul>\n)}"
      }
    ],
    "practicalNotes": [
      "Explanation: role=\"alert\" tells screen readers that the summary has changed. Object.values turns the errors object into a list of messages."
    ],
    "codeExamples": {
      "intro": "Create src/utils/validation.js with the rules, then connect them to RegistrationForm.jsx from Day 10. The form now blocks submission until every rule passes. Complete solution for the leave form with validation. It reuses the rules from src/utils/leaveValidation.js and shows the errors only after a field has been touched.",
      "files": [
        {
          "label": "src/utils/validation.js",
          "lang": "js",
          "code": "export function validateRegistration(values) {\n  const errors = {};\n  if (!values.name.trim()) errors.name = 'Full name is required';\n  else if (values.name.trim().length < 3) errors.name = 'Name must be at least 3 characters';\n  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email';\n  if (values.phone.replace(/\\D/g, '').length < 10) errors.phone = 'Enter a 10-digit phone number';\n  return errors;\n}"
        },
        {
          "label": "src/components/RegistrationForm.jsx (validation version, changed parts)",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/components/LeaveFormValidated.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: validateRegistration is a plain function. You can test it without opening the browser.",
        "Step 2: errors are computed during every render from the current form, so they always match the screen.",
        "Step 3: touched records which fields the user has left. showError displays a message only for those fields, or after a submit attempt.",
        "Step 4: handleSubmit sets submitAttempted, then stops when the form is invalid.",
        "Step 5: noValidate turns off the browser messages so that your messages are the only ones shown."
      ]
    },
    "expectedOutput": "Leaving the name field empty shows Full name is required. Typing a short name shows the length message. A phone number with fewer than ten digits shows an error after you leave the field. Pressing Register with empty fields shows every error at once; when all rules pass, the summary appears.",
    "realWorldApplication": "Banking forms, insurance claims and government portals validate phone numbers and emails with rules like these. The same function can run again on the server, because the browser alone cannot be trusted.",
    "exercises": {
      "handsOnTask": "Add a rule that the full name must contain a space (first and last name). Show Enter your first and last name when it does not.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Leave Request validation: start date required, end date must be the same or later than the start date, reason at least 10 characters. Show all messages and disable the button until the form is valid."
        },
        {
          "type": "box",
          "label": "src/utils/leaveValidation.js (solution)",
          "lang": "js",
          "code": "export function validateLeave(values) {\n  const errors = {};\n  if (!values.startDate) errors.startDate = 'Start date is required';\n  if (!values.endDate || values.endDate < values.startDate) errors.endDate = 'End date must be on or after start date';\n  if (values.reason.trim().length < 10) errors.reason = 'Reason must be at least 10 characters';\n  return errors;\n}"
        }
      ],
      "interviewQuestions": [
        "Why keep validation rules outside the component?",
        "Why should errors be derived instead of stored?",
        "What does touched state do?",
        "Why must the server validate data too?",
        "How would you test a validation function?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Password must have at least 8 characters",
          "lang": "js",
          "code": "const checkPassword = (pw) => (pw.length < 8 ? 'Minimum 8 characters' : '');"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Check that two passwords match",
          "lang": "js",
          "code": "const checkMatch = (pw, confirm) => (pw !== confirm ? 'Passwords do not match' : '');"
        },
        {
          "type": "explanation",
          "text": "Explanation: each function returns an empty string when the value is valid, which is easy to check with if."
        }
      ],
      "dailyAssignment": "Complete the first-and-last-name rule and the Leave Request validation. Test five invalid inputs and one valid input for each form."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Error shows before typing",
          "cause": "Errors not connected to touched state",
          "fix": "Show errors only when touched or submitted"
        },
        {
          "problem": "Valid email rejected",
          "cause": "Pattern too strict or spaces not trimmed",
          "fix": "Trim the value before testing"
        },
        {
          "problem": "Submit works with empty fields",
          "cause": "Validation not checked in submit",
          "fix": "Return early when errors exist"
        },
        {
          "problem": "Old error stays after fixing",
          "cause": "Errors stored in state and never updated",
          "fix": "Derive errors from current values"
        },
        {
          "problem": "Phone accepts letters",
          "cause": "No digit filter",
          "fix": "Remove non-digits before counting"
        }
      ],
      "notes": [
        "Wrong: errors stored in state and not updated when values change",
        "Right: errors derived from the current values on every render"
      ],
      "solveIndependently": [
        "Call validateRegistration with a sample object in the browser console and check the result.",
        "Log the errors object on each render to see which rule fails.",
        "Test each rule with one value that passes and one that fails."
      ]
    },
    "checklist": [
      "I can write validation as a pure function.",
      "I show errors only after touch or submit.",
      "I block submit while errors exist.",
      "I validate trimmed values.",
      "I know the server must validate again."
    ]
  },
  {
    "day": 12,
    "title": "React Router: Dashboard, Employee List, Details and Route Parameters",
    "week": "Week 2 · React Core Development",
    "weekNumber": 2,
    "plannedDate": "2027-01-11",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "A company product has many pages, and each page needs its own address: a manager shares a link to one employee record, or a support engineer opens the same page as a customer. Routing gives each screen an address that works when it is shared or refreshed.",
    "learningObjectives": [
      "How to install React Router and set up BrowserRouter.",
      "How to define routes for the dashboard, employee list, employee details and a not-found page.",
      "How to navigate with Link and NavLink instead of plain anchor tags.",
      "How to read a route parameter with useParams."
    ],
    "theory": [
      "React Router maps URLs to components. BrowserRouter connects the app to the browser address bar. Routes and Route decide which element to show for a path. A dynamic segment such as :id matches any value in that position.",
      "Navigation with Link changes the address and the screen without reloading the whole page. A plain anchor tag reloads the app and loses state."
    ],
    "syntaxRules": [
      "Install with npm install react-router-dom.",
      "Wrap the app once in BrowserRouter, in main.jsx.",
      "Use to=\"/path\" with Link and NavLink.",
      "Read parameters with const { id } = useParams(); they are always strings.",
      "Put the catch-all route * last."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A static route",
        "lang": "jsx",
        "code": "<Route path=\"/employees\" element={<Employees />} />"
      },
      {
        "label": "Example 2: A dynamic route with a parameter",
        "lang": "jsx",
        "code": "<Route path=\"/employees/:id\" element={<EmployeeDetails />} />"
      },
      {
        "label": "Example 3: A link that keeps the app running",
        "lang": "jsx",
        "code": "<NavLink to=\"/\" end>Dashboard</NavLink>"
      },
      {
        "label": "Example 4: Breadcrumbs built from the current address",
        "lang": "jsx",
        "code": "const { pathname } = useLocation();\nconst parts = pathname.split('/').filter(Boolean);"
      }
    ],
    "practicalNotes": [
      "Explanation: pathname is split into segments, and each link is built from the segments before it. Adding this component to App shows the trail on every page."
    ],
    "codeExamples": {
      "intro": "Install the router, then update the project entry point, the routes, the sidebar and the data file.",
      "files": [
        {
          "label": "Terminal",
          "lang": "bash",
          "code": "npm install react-router-dom"
        },
        {
          "label": "src/main.jsx",
          "lang": "jsx",
          "code": "import { BrowserRouter } from 'react-router-dom';\nReactDOM.createRoot(document.getElementById('root')).render(\n  <BrowserRouter><App /></BrowserRouter>\n);"
        },
        {
          "label": "src/data/employees.js (extended with contact details)",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/App.jsx",
          "lang": "jsx",
          "code": "<Routes>\n  <Route path=\"/\" element={<Dashboard />} />\n  <Route path=\"/employees\" element={<Employees />} />\n  <Route path=\"/employees/:id\" element={<EmployeeDetails />} />\n  <Route path=\"/reports\" element={<Reports />} />\n  <Route path=\"*\" element={<NotFound />} />\n</Routes>"
        },
        {
          "label": "src/components/Sidebar.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/pages/EmployeeDetails.jsx",
          "lang": "jsx",
          "code": "import { useParams, Link } from 'react-router-dom';\nimport { employees } from '../data/employees';\n\nfunction EmployeeDetails() {\n  const { id } = useParams();\n  const emp = employees.find((e) => String(e.id) === id);\n  if (!emp) return <p>Employee not found.</p>;\n  return (\n    <div>\n      <h1>{emp.name}</h1>\n      <p>{emp.department}</p>\n      <Link to=\"/employees\">Back to list</Link>\n    </div>\n  );\n}\nexport default EmployeeDetails;"
        },
        {
          "label": "src/pages/NotFound.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/pages/Reports.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: main.jsx wraps the whole app in BrowserRouter, so every component can use routing.",
        "Step 2: App renders the matching page inside the Routes block. The Navbar and Footer stay on every page.",
        "Step 3: The :id segment in /employees/:id is read by useParams. It arrives as text, so the code compares String(e.id) with it.",
        "Step 4: NavLink adds an active class to the current page. The end prop stops the dashboard link from being active on every page.",
        "Step 5: Unknown addresses fall into the * route, which shows NotFound."
      ]
    },
    "expectedOutput": "Clicking Employees in the sidebar changes the address to /employees and shows the employee cards. Visiting /employees/1 shows Ravi Kumar with his contact details. Visiting /employees/99 shows Employee not found. Visiting /banana shows Page not found. The browser Back button works on every page.",
    "realWorldApplication": "Support teams send links such as /tickets/4821 to colleagues. Every admin product works this way: one list page, one details page per record, and a route for each report.",
    "exercises": {
      "handsOnTask": "Add a /employees/:id/edit route that shows the text Edit page for employee and the id. Add an Edit link on the details page.",
      "miniProject": [
        {
          "type": "text",
          "text": "Add a Tasks route at /tasks that renders the TaskManager component from Day 5. Add it to the sidebar with a NavLink and check that the active highlight moves correctly."
        },
        {
          "type": "box",
          "label": "src/App.jsx (added route)",
          "lang": "jsx",
          "code": "<Routes>\n  <Route path=\"/\" element={<Dashboard />} />\n  <Route path=\"/employees\" element={<Employees />} />\n  <Route path=\"/employees/:id\" element={<EmployeeDetails />} />\n  <Route path=\"/reports\" element={<Reports />} />\n  <Route path=\"*\" element={<NotFound />} />\n</Routes>"
        }
      ],
      "interviewQuestions": [
        "What is the difference between Link and a normal anchor tag?",
        "What does BrowserRouter do?",
        "How do you read a value from the URL?",
        "Why must the catch-all route be last?",
        "What is NavLink for?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: A route that shows a user by id",
          "lang": "jsx",
          "code": "const { id } = useParams();\nreturn <h2>User #{id}</h2>;"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: A link that goes back to the list",
          "lang": "jsx",
          "code": "<Link to=\"/employees\">Back to Employees</Link>"
        },
        {
          "type": "explanation",
          "text": "Explanation: the parameter name in the route must match the name read by useParams."
        }
      ],
      "dailyAssignment": "Complete the Edit route and the Tasks route. Test every link and the Back button in the browser."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "useParams is not a function / router error",
          "cause": "Component outside BrowserRouter",
          "fix": "Wrap the app in BrowserRouter in main.jsx"
        },
        {
          "problem": "Page reloads on link click",
          "cause": "Using a normal anchor tag",
          "fix": "Use Link or NavLink"
        },
        {
          "problem": "Parameter never matches",
          "cause": "Comparing a string with a number",
          "fix": "Use String(id) or Number(param)"
        },
        {
          "problem": "Dashboard highlighted on every page",
          "cause": "NavLink missing end prop",
          "fix": "Add end to the root link"
        },
        {
          "problem": "Refresh shows 404 on the live site",
          "cause": "Host has no rewrite rule",
          "fix": "Covered on Day 29"
        }
      ],
      "notes": [],
      "solveIndependently": [
        "Log useParams() in the details page to see the exact values arriving.",
        "Type the address in the browser by hand to see whether the route itself works.",
        "Check the route path spelling against the link to."
      ]
    },
    "checklist": [
      "I can install and wrap the app in BrowserRouter.",
      "I can define static and dynamic routes.",
      "I can read a parameter with useParams.",
      "I use Link and NavLink for navigation.",
      "I have a not-found route."
    ]
  },
  {
    "day": 13,
    "title": "Fetch API and JSON: GET, POST, PUT and DELETE",
    "week": "Week 2 · React Core Development",
    "weekNumber": 2,
    "plannedDate": "2027-01-12",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Company frontends talk to REST APIs for every action: listing employees, creating a leave request, updating a profile and deleting a document. Being able to read a request in DevTools and explain its method, body and status code is a core skill in daily work.",
    "learningObjectives": [
      "How the four HTTP methods map to the four CRUD actions.",
      "How to send and read JSON with the built-in fetch function.",
      "How to check the status code and handle failures.",
      "How to work with a sample REST API and see every request in DevTools."
    ],
    "theory": [
      "A REST API exposes resources at URLs. GET reads, POST creates, PUT or PATCH updates and DELETE removes. fetch sends the request and returns a promise for the response. response.json() reads the body as data.",
      "fetch does not throw for a 404 or 500 response. Check response.ok yourself. It throws only when the network fails."
    ],
    "syntaxRules": [
      "Read with fetch(url) and no options.",
      "Send JSON with method, headers and body: body: JSON.stringify(data).",
      "Set headers: { 'Content-Type': 'application/json' } for JSON bodies.",
      "Always check response.ok before response.json().",
      "Never put secret keys in front-end code."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: GET a list",
        "lang": "js",
        "code": "const res = await fetch('https://jsonplaceholder.typicode.com/users');\nif (!res.ok) throw new Error(`HTTP ${res.status}`);\nconst users = await res.json();"
      },
      {
        "label": "Example 2: POST a new record",
        "lang": "js",
        "code": "const res = await fetch(url, {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(newEmployee),\n});"
      },
      {
        "label": "Example 3: PUT and DELETE",
        "lang": "js",
        "code": "await fetch(`${url}/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });\nawait fetch(`${url}/${id}`, { method: 'DELETE' });"
      },
      {
        "label": "Example 4: Search with cancellation of the previous request",
        "lang": "js",
        "code": "const controller = new AbortController();\nfetch(`/api/users?q=${term}`, { signal: controller.signal });"
      }
    ],
    "practicalNotes": [
      "Explanation: each keystroke aborts the previous request. Only the answer to the latest term is kept, so results never appear out of order."
    ],
    "codeExamples": {
      "intro": "Create src/services/employeeApi.js with one function per HTTP method, then build a demo page that uses them. The test API accepts writes but does not store them, so the list reloads the original data. This is normal for a practice API.",
      "files": [
        {
          "label": "src/services/employeeApi.js",
          "lang": "js",
          "code": "const BASE = 'https://jsonplaceholder.typicode.com/users';\n\nasync function request(path = '', options = {}) {\n  const res = await fetch(`${BASE}${path}`, {\n    headers: { 'Content-Type': 'application/json' },\n    ...options,\n  });\n  if (!res.ok) throw new Error(`Request failed (${res.status})`);\n  if (res.status === 204) return null;\n  return res.json();\n}\n\nexport const employeeApi = {\n  list: () => request(),\n  create: (data) => request('', { method: 'POST', body: JSON.stringify(data) }),\n  update: (id, data) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(data) }),\n  remove: (id) => request(`/${id}`, { method: 'DELETE' }),\n};"
        },
        {
          "label": "src/pages/ApiLab.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "Add this route in App.jsx and a link in Sidebar.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: request() adds the base URL and JSON header, then throws an error for any non-success status.",
        "Step 2: DELETE usually returns no body, so the function returns null for status 204 instead of calling json().",
        "Step 3: Each method in employeeApi describes one REST action with a clear name.",
        "Step 4: ApiLab runs an action inside try and finally, so the busy flag is always cleared.",
        "Step 5: New log lines are added to the front of the list, so the latest result appears first."
      ]
    },
    "expectedOutput": "Five buttons. Each click adds a line to the log: for example GET list ok with a short JSON preview. The POST line shows a new id from the server. After clicking DELETE, the log reports ok, but a later GET still returns the record, showing that the practice API does not store changes.",
    "realWorldApplication": "Every admin screen calls these five operations. When a manager edits an employee, the page sends a PUT, waits for the response, and then shows the saved values. Knowing which method and status code belongs to each action makes bugs much easier to find.",
    "exercises": {
      "handsOnTask": "Add a GET one button that takes the id from a text input. Show the returned name in the log, and show an error line when the id does not exist, such as 999.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Leave Request API client: functions submitLeave, getLeaves and cancelLeave that use the request helper. Test each function from a page with three buttons and a log."
        },
        {
          "type": "box",
          "label": "src/services/leaveApi.js (solution)",
          "lang": "jsx",
          "code": ""
        }
      ],
      "interviewQuestions": [
        "What is the difference between PUT and PATCH?",
        "Does fetch reject on a 404 response?",
        "How do you send JSON with fetch?",
        "Why return null for a 204 response?",
        "What does response.ok mean?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Delete a record and report success",
          "lang": "js",
          "code": "async function deleteRecord(id) {\n  const res = await fetch(`/api/items/${id}`, { method: 'DELETE' });\n  return res.ok;\n}"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Fetch and count the items",
          "lang": "js",
          "code": "async function countItems(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('Failed');\n  const items = await res.json();\n  return items.length;\n}"
        },
        {
          "type": "explanation",
          "text": "Explanation: exercise 1 returns a boolean from the status; exercise 2 reads the JSON array and returns its length."
        }
      ],
      "dailyAssignment": "Complete the GET one input task and the leave API client. Record the request and response for each method in a notes file."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Unexpected token < in JSON",
          "cause": "Server returned an HTML error page",
          "fix": "Check the response status and URL first"
        },
        {
          "problem": "Request fails with CORS error",
          "cause": "Browser blocks the origin",
          "fix": "Use the API allowed by the server; configure CORS on your backend"
        },
        {
          "problem": "Body is empty on the server",
          "cause": "Missing JSON.stringify",
          "fix": "Stringify the object in body"
        },
        {
          "problem": "Status 404 for a valid record",
          "cause": "Wrong id or path",
          "fix": "Print the URL in the console"
        },
        {
          "problem": "Change does not persist",
          "cause": "Practice API does not store writes",
          "fix": "Expected; the real backend is covered on Day 24"
        }
      ],
      "notes": [
        "Wrong: reading the body without checking the status",
        "Right: check the status first, then read the body"
      ],
      "solveIndependently": [
        "Open DevTools, Network tab, and click the request. Read the method, status, request payload and response.",
        "Print the URL and the body before fetch with console.log.",
        "Compare the failing request with a working one in the same file."
      ]
    },
    "checklist": [
      "I can explain GET, POST, PUT and DELETE.",
      "I can send JSON with fetch.",
      "I check response.ok before reading data.",
      "I can find a request in the Network tab.",
      "I keep API calls in a service file."
    ]
  },
  {
    "day": 14,
    "title": "Axios, Loading States, Error Handling and useContext",
    "week": "Week 2 · React Core Development",
    "weekNumber": 2,
    "plannedDate": "2027-01-13",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Most company frontends use Axios or a similar helper, because it sets the base URL, timeouts and tokens once for the whole app. Context lets any component read the current user or theme without passing it down through many layers.",
    "learningObjectives": [
      "How to configure one Axios client with a base URL and a timeout.",
      "How to convert errors into messages users can understand.",
      "How to share values such as the theme and the signed-in user with useContext.",
      "How to combine loading, error and success states in one component."
    ],
    "theory": [
      "Axios returns the parsed body in response.data and throws an error for failed status codes. error.response gives the status when the server answered.",
      "Context has three parts: createContext makes it, a Provider supplies a value, and useContext reads the nearest value. Use it for values many components share, not for every piece of state."
    ],
    "syntaxRules": [
      "Install with npm install axios.",
      "Create one instance with axios.create and import it everywhere.",
      "Read the body from res.data, not res.json().",
      "Create the context with createContext and provide it near the top of the tree.",
      "Throw a helpful error from a custom hook when the provider is missing."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A configured Axios instance",
        "lang": "js",
        "code": "const http = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com', timeout: 8000 });"
      },
      {
        "label": "Example 2: Getting data and reading the body",
        "lang": "js",
        "code": "const res = await http.get('/users');\nconsole.log(res.data);"
      },
      {
        "label": "Example 3: A context with a value and a hook",
        "lang": "jsx",
        "code": "const AppContext = createContext(null);\nexport const useApp = () => {\n  const ctx = useContext(AppContext);\n  if (!ctx) throw new Error('useApp must be used inside AppProvider');\n  return ctx;\n};"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Install Axios, create the HTTP client, create the context, and use both in the navbar and the employee directory.",
      "files": [
        {
          "label": "Terminal",
          "lang": "bash",
          "code": "npm install axios"
        },
        {
          "label": "src/services/http.js",
          "lang": "js",
          "code": "import axios from 'axios';\nexport const http = axios.create({\n  baseURL: 'https://jsonplaceholder.typicode.com',\n  timeout: 8000,\n});\nexport function errorMessage(err) {\n  if (err.response) return `Server error (${err.response.status})`;\n  if (err.code === 'ECONNABORTED') return 'Request timed out';\n  return 'Network error — check your connection';\n}"
        },
        {
          "label": "src/context/AppContext.jsx",
          "lang": "jsx",
          "code": "import { createContext, useContext, useState } from 'react';\n\nconst AppContext = createContext(null);\n\nexport function AppProvider({ children }) {\n  const [theme, setTheme] = useState('light');\n  const user = { name: 'Asha Rao', role: 'Admin' };\n  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));\n  return <AppContext.Provider value={{ user, theme, toggleTheme }}>{children}</AppContext.Provider>;\n}\n\nexport function useApp() {\n  const ctx = useContext(AppContext);\n  if (!ctx) throw new Error('useApp must be used inside AppProvider');\n  return ctx;\n}"
        },
        {
          "label": "src/main.jsx (add the provider)",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/components/Navbar.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/components/EmployeeDirectory.jsx (Axios version, changed parts)",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "Add to src/App.css",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: axios.create stores the base URL and timeout once; every call uses them.",
        "Step 2: errorMessage reads error.response.status when the server answered, and explains network and timeout failures in plain words.",
        "Step 3: AppProvider stores the theme and exposes it with the user through one value object.",
        "Step 4: useApp throws a clear message if a component is rendered outside the provider.",
        "Step 5: The directory uses the ignore flag from Day 8, so a late response cannot overwrite a newer one."
      ]
    },
    "expectedOutput": "The navbar shows Signed in as Asha Rao and a button labelled Switch to dark. Clicking it turns the navbar dark. The employee list loads through Axios and shows names. Blocking the network shows the offline message.",
    "realWorldApplication": "Enterprise apps configure one Axios instance with the company API address and attach the user token in an interceptor. Context provides the signed-in user and the theme to every page.",
    "exercises": {
      "handsOnTask": "Add a language value to AppContext with the options en and hi. Show a greeting in the navbar in each language, and add a button to switch.",
      "miniProject": [
        {
          "type": "text",
          "text": "Add an interceptor to the Axios instance that logs every failed request with its status and URL. Then add a Retry button to the directory that calls the request again."
        },
        {
          "type": "box",
          "label": "src/services/http.js (interceptor added)",
          "lang": "js",
          "code": "import axios from 'axios';\nexport const http = axios.create({\n  baseURL: 'https://jsonplaceholder.typicode.com',\n  timeout: 8000,\n});\nexport function errorMessage(err) {\n  if (err.response) return `Server error (${err.response.status})`;\n  if (err.code === 'ECONNABORTED') return 'Request timed out';\n  return 'Network error — check your connection';\n}"
        }
      ],
      "interviewQuestions": [
        "What problem does Context solve?",
        "What does res.data contain in Axios?",
        "Why use one Axios instance for the whole app?",
        "How does useContext find its value?",
        "When should you not use Context?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: A custom hook that reads the user name",
          "lang": "js",
          "code": "export const useUserName = () => useApp().user.name;"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Map an error status to a message",
          "lang": "js",
          "code": "const mapStatus = (s) => ({ 401: 'Please sign in', 404: 'Not found' }[s] ?? 'Unexpected error');"
        },
        {
          "type": "explanation",
          "text": "Explanation: both exercises keep the decision in one small function that is easy to test."
        }
      ],
      "dailyAssignment": "Add the language switch from the hands-on task and the Retry button from the mini-project. Test the offline case in DevTools."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "useApp must be used inside AppProvider",
          "cause": "Provider missing above the component",
          "fix": "Wrap App in AppProvider in main.jsx"
        },
        {
          "problem": "res.json is not a function",
          "cause": "Using fetch style with Axios",
          "fix": "Read res.data"
        },
        {
          "problem": "Theme does not change",
          "cause": "Button calls toggleTheme() immediately",
          "fix": "Use onClick={toggleTheme}"
        },
        {
          "problem": "Every render refetches data",
          "cause": "Dependency array missing or changing",
          "fix": "Use [] when the data is fixed"
        },
        {
          "problem": "Timeout on slow network",
          "cause": "Default timeout too short",
          "fix": "Increase timeout in axios.create"
        }
      ],
      "notes": [],
      "solveIndependently": [
        "Check error.response in the console to see the real status.",
        "Confirm the provider wraps the component by searching main.jsx for AppProvider.",
        "Use the Network tab to see whether Axios sent the request you expected."
      ]
    },
    "checklist": [
      "I can create and use an Axios instance.",
      "I read data from res.data.",
      "I can turn errors into clear messages.",
      "I can create a context, a provider and a hook.",
      "I know when Context is the right tool."
    ]
  },
  {
    "day": 15,
    "title": "useRef: Focus Management, DOM Access and Practical Form Interactions",
    "week": "Week 3 · Intermediate React Development",
    "weekNumber": 3,
    "plannedDate": "2027-01-14",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Accessible forms focus the first field, keyboard users move between fields without a mouse, and dialogs return focus when closed. Companies test these behaviours, and developers use refs to control focus and scroll. Refs also keep timer ids and previous values without making the screen redraw.",
    "learningObjectives": [
      "How useRef stores a value that does not trigger a re-render.",
      "How to focus an input, scroll to an element and read its size.",
      "How to tell when to use state and when to use a ref.",
      "How to build a search box that focuses itself and clears with one click."
    ],
    "theory": [
      "useRef(initial) returns an object with a current property. Changing current does not re-render the component. React attaches a DOM node to current when you pass the ref to an element with the ref attribute.",
      "Use state for values that appear on screen. Use a ref for values the screen does not show, and for direct access to DOM elements."
    ],
    "syntaxRules": [
      "Import the Hook: import { useRef } from 'react';.",
      "Attach it with ref={inputRef}, not ref={inputRef.current}.",
      "Read ref.current inside effects and event handlers, not while rendering.",
      "Check ref.current for null when the element may be missing."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Focus an input on mount",
        "lang": "jsx",
        "code": "const inputRef = useRef(null);\nuseEffect(() => { inputRef.current?.focus(); }, []);\nreturn <input ref={inputRef} />;"
      },
      {
        "label": "Example 2: Focus a button from a click",
        "lang": "jsx",
        "code": "<button onClick={() => targetRef.current?.focus()}>Jump to save</button>"
      },
      {
        "label": "Example 3: A value that survives renders without re-rendering",
        "lang": "jsx",
        "code": "const renderCount = useRef(0);\nrenderCount.current += 1;"
      },
      {
        "label": "Example 4: Reading the size of an element",
        "lang": "jsx",
        "code": "const width = boxRef.current?.getBoundingClientRect().width;"
      },
      {
        "label": "Example 5: Focus after an action and keep the value in a ref",
        "lang": "jsx",
        "code": "const prevNote = useRef('');\nprevNote.current = text;"
      }
    ],
    "practicalNotes": [
      "The textarea keeps the typed text in state, because the screen shows it. The ref only handles focus, which the screen does not show."
    ],
    "codeExamples": {
      "intro": "Create src/components/FocusSearch.jsx. It focuses the input on mount, clears the text and refocuses the input, and shows how many characters were typed in the current session.",
      "files": [
        {
          "label": "src/components/FocusSearch.jsx",
          "lang": "jsx",
          "code": "import { useEffect, useRef, useState } from 'react';\n\nfunction FocusSearch({ onSearch }) {\n  const [query, setQuery] = useState('');\n  const inputRef = useRef(null);\n  const typedCount = useRef(0);\n\n  useEffect(() => { inputRef.current?.focus(); }, []);\n\n  const handleChange = (e) => {\n    typedCount.current += 1;\n    setQuery(e.target.value);\n    onSearch(e.target.value);\n  };\n\n  const clearSearch = () => {\n    setQuery('');\n    onSearch('');\n    inputRef.current?.focus();\n  };\n\n  return (\n    <div>\n      <input ref={inputRef} aria-label=\"Search employees\" value={query} onChange={handleChange} />\n      <button type=\"button\" onClick={clearSearch}>Clear</button>\n    </div>\n  );\n}\nexport default FocusSearch;"
        },
        {
          "label": "src/pages/Employees.jsx (use the search box)",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: inputRef starts as null, and React sets it to the input element during the commit.",
        "Step 2: The effect with [] focuses the input once, after the element exists.",
        "Step 3: clearSearch updates the state, notifies the parent, and returns focus to the input for fast retyping.",
        "Step 4: The aria-label gives screen readers a name for the field, which matters as much as focus."
      ]
    },
    "expectedOutput": "The page opens with the cursor already in the search box. Typing filters the list. Clicking Clear empties the box, removes the filter and puts the cursor back in the box.",
    "realWorldApplication": "Ticket systems focus the message box when a ticket opens. Admin search bars focus on load so that a support agent can type a name immediately. A ref is the simplest tool for this.",
    "exercises": {
      "handsOnTask": "Add a Next button and a Previous button that move focus between three inputs (name, email, phone) using refs stored in an array. Explain in one sentence why refs are used instead of state.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Quick Add row for the task list: an input that focuses after each task is added, and an Enter key that submits. Use a ref for the input and clear it with state."
        },
        {
          "type": "box",
          "label": "src/components/QuickAdd.jsx (solution)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Extend the Employees page into a full searchable directory. Add a \"Focus search\" keyboard shortcut (press / to jump to the search box), a result counter, and a Clear button. Use one ref for the search box and state for the filtered list."
        },
        {
          "type": "box",
          "label": "src/hooks/useFocusOnSlash.js",
          "lang": "js",
          "code": "import { useEffect } from 'react';\n\nexport function useFocusOnSlash(ref) {\n  useEffect(() => {\n    const onKey = (e) => {\n      if (e.key === '/' && document.activeElement !== ref.current) {\n        e.preventDefault();\n        ref.current?.focus();\n      }\n    };\n    window.addEventListener('keydown', onKey);\n    return () => window.removeEventListener('keydown', onKey);\n  }, [ref]);\n}"
        },
        {
          "type": "box",
          "label": "src/components/DirectorySearch.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "src/pages/Employees.jsx (solution using the component)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Why useCallback here: onResults is in the dependency array of DirectorySearch. Without useCallback, a new function on every render would run the filter effect on every render."
        },
        {
          "type": "text",
          "text": "Test it: open the page, press / and type \"ra\". The counter should read the number of matching names. Press Clear and confirm the cursor returns to the box."
        }
      ],
      "interviewQuestions": [
        "What does useRef return and what is special about it?",
        "When would you use a ref instead of state?",
        "Why must you not read ref.current during rendering?",
        "How do you focus an input from a button?",
        "Why is focus management important for accessibility?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Store the previous value of a prop",
          "lang": "js",
          "code": "function usePrevious(value) {\n  const ref = useRef();\n  useEffect(() => { ref.current = value; });\n  return ref.current;\n}"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Scroll an element into view",
          "lang": "jsx",
          "code": "sectionRef.current?.scrollIntoView({ behavior: 'smooth' });"
        },
        {
          "type": "explanation",
          "text": "Explanation: usePrevious returns the value from the previous render because the ref is updated after the render finishes."
        }
      ],
      "dailyAssignment": "Complete the Next and Previous focus task and the Quick Add mini-project. Test both with the keyboard only."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Cannot read properties of null (focus)",
          "cause": "Ref used before the element exists",
          "fix": "Call focus in an effect or handler"
        },
        {
          "problem": "Screen does not update after ref change",
          "cause": "Ref holds data the screen needs",
          "fix": "Store displayed data in state"
        },
        {
          "problem": "Focus does not move",
          "cause": "Ref attached to a wrapper, not the input",
          "fix": "Attach the ref to the input element"
        },
        {
          "problem": "ref={inputRef.current} gives null",
          "cause": "Value read during render",
          "fix": "Pass the ref object, not its current value"
        }
      ],
      "notes": [
        "Wrong: reading the ref while rendering",
        "Right: read it in an effect after the element exists",
        "Mistake: storing typed text in a ref and expecting the screen to update. The screen will not change, because a ref change does not re-render. Keep text in state.",
        "Mistake: using a ref with a conditional element that is not rendered. The current value is null until the element appears, so check it first with if (ref.current)."
      ],
      "solveIndependently": [
        "Log ref.current inside the effect to confirm that it holds an element.",
        "Check that the ref attribute is on the element you expect in the Elements panel of DevTools.",
        "Remove the ref and watch whether the error changes, to confirm that the ref is the cause."
      ]
    },
    "checklist": [
      "I can attach a ref to an element.",
      "I can focus an input on mount and on a click.",
      "I never read ref.current while rendering.",
      "I know when to choose a ref over state."
    ]
  },
  {
    "day": 16,
    "title": "Custom Hooks: useFetch and useLocalStorage",
    "week": "Week 3 · Intermediate React Development",
    "weekNumber": 3,
    "plannedDate": "2027-01-18",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Teams copy the same loading and error code into many components unless they share a Hook. Companies build libraries of Hooks such as useFetch, useAuth and useDebounce so that each feature is shorter and every fix lands in one place.",
    "learningObjectives": [
      "What a custom Hook is and how it reuses stateful logic.",
      "How to build useFetch to load data with loading and error states.",
      "How to build useLocalStorage to remember values after a reload.",
      "How to use both Hooks in real components."
    ],
    "theory": [
      "A custom Hook is a function whose name starts with use and which calls other Hooks. Each component that uses it gets its own state. The rules of Hooks still apply: call them at the top level and in the same order.",
      "A custom Hook separates logic from display. The component decides how to show data; the Hook decides how to get it."
    ],
    "syntaxRules": [
      "Name the function with the use prefix.",
      "Return a clear shape, such as { data, loading, error } or [value, setValue].",
      "Place Hooks in src/hooks.",
      "Keep side effects inside useEffect with a cleanup."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A counter Hook",
        "lang": "js",
        "code": "function useCounter(initial = 0) {\n  const [count, setCount] = useState(initial);\n  return { count, inc: () => setCount((c) => c + 1), reset: () => setCount(initial) };\n}"
      },
      {
        "label": "Example 2: Using the counter in two components",
        "lang": "jsx",
        "code": "const a = useCounter(0); const b = useCounter(10); // Independent state!"
      },
      {
        "label": "Example 3: A Hook that returns a value and a setter",
        "lang": "js",
        "code": "const [dept, setDept] = useLocalStorage('dept', 'All');"
      },
      {
        "label": "Example 4: A Hook that reads the window width",
        "lang": "js",
        "code": "function useWindowWidth() {\n  const [w, setW] = useState(window.innerWidth);\n  useEffect(() => {\n    const onResize = () => setW(window.innerWidth);\n    window.addEventListener('resize', onResize);\n    return () => window.removeEventListener('resize', onResize);\n  }, []);\n  return w;\n}"
      }
    ],
    "practicalNotes": [
      "Each Hook call is independent. The cleanup removes the listener so that unmounted components do not keep reacting to resize events."
    ],
    "codeExamples": {
      "intro": "Create the two Hooks in src/hooks, then use them in the Employees page to load the directory and to remember the chosen department after a reload.",
      "files": [
        {
          "label": "src/hooks/useFetch.js",
          "lang": "js",
          "code": "import { useEffect, useState } from 'react';\n\nexport function useFetch(url) {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    const controller = new AbortController();\n    setLoading(true);\n    fetch(url, { signal: controller.signal })\n      .then((r) => { if (!r.ok) throw new Error('Load failed'); return r.json(); })\n      .then((json) => { setData(json); setError(null); })\n      .catch((err) => { if (err.name !== 'AbortError') setError(err.message); })\n      .finally(() => setLoading(false));\n    return () => controller.abort();\n  }, [url]);\n\n  return { data, loading, error };\n}"
        },
        {
          "label": "src/hooks/useLocalStorage.js",
          "lang": "js",
          "code": "import { useEffect, useState } from 'react';\n\nexport function useLocalStorage(key, initialValue) {\n  const [value, setValue] = useState(() => {\n    try {\n      const saved = localStorage.getItem(key);\n      return saved ? JSON.parse(saved) : initialValue;\n    } catch {\n      return initialValue;\n    }\n  });\n  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);\n  return [value, setValue];\n}"
        },
        {
          "label": "src/pages/Employees.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: useFetch returns three values. The page decides what to show for each state.",
        "Step 2: The cleanup aborts the request if the url changes or the component unmounts.",
        "Step 3: useLocalStorage reads the saved value once, using a function as the initial state.",
        "Step 4: A try block protects the page when the stored text is not valid JSON.",
        "Step 5: The effect writes the value whenever it changes, so the saved copy is always current."
      ]
    },
    "expectedOutput": "The page shows Loading employees, then the list. Changing the department filter and reloading the page keeps the chosen value. Going offline shows the error message.",
    "realWorldApplication": "Every product team has a useFetch-style Hook and a remembered-preferences Hook. They hold table sort order, collapsed panels and the last selected company, so users do not set them again after each visit.",
    "exercises": {
      "handsOnTask": "Add a useDebounce Hook that returns a value only after it stops changing for 400 ms. Use it in the search box so that the filter runs after the user pauses typing.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a useTheme Hook that stores the theme in local storage and applies it to the document body. Use it in the navbar button from Day 14."
        },
        {
          "type": "box",
          "label": "src/hooks/useTheme.js (solution)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Build a useDebounce Hook and use it in the employee search so that filtering runs only after the user stops typing for 400 ms. Show a \"Searching...\" label while the delay is running."
        },
        {
          "type": "box",
          "label": "src/hooks/useDebounce.js",
          "lang": "js",
          "code": "import { useEffect, useState } from 'react';\n\nexport function useDebounce(value, delay = 400) {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => {\n    const id = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(id);\n  }, [value, delay]);\n  return debounced;\n}"
        },
        {
          "type": "box",
          "label": "src/pages/SearchDemo.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Step by step: each keystroke changes text and restarts the timer. The cleanup clears the previous timer, so only the last value survives 400 ms of quiet and becomes delayed."
        },
        {
          "type": "text",
          "text": "Expected output: typing \"priya\" quickly shows Searching... once, then the single matching row."
        }
      ],
      "interviewQuestions": [
        "What is a custom Hook?",
        "Do two components using the same custom Hook share state?",
        "Why must custom Hook names start with use?",
        "What does useFetch need to handle for a good user experience?",
        "Why wrap JSON.parse in try and catch when reading storage?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: useCounter with a maximum",
          "lang": "js",
          "code": "const inc = () => setCount((c) => Math.min(max, c + 1));"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Return a boolean from useToggle",
          "lang": "js",
          "code": "function useToggle(init = false) {\n  const [on, setOn] = useState(init);\n  return { on, toggle: () => setOn((v) => !v) };\n}"
        },
        {
          "type": "explanation",
          "text": "Explanation: each Hook returns a small object with named actions, which is easier to read than positional arrays."
        }
      ],
      "dailyAssignment": "Complete the useDebounce Hook and the useTheme mini-project. Use both in one page and explain in writing where each Hook keeps its state."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Hook called in an if statement",
          "cause": "Conditional Hook call",
          "fix": "Call the Hook at the top, handle the condition inside"
        },
        {
          "problem": "Data is always stale",
          "cause": "Missing url in dependency array",
          "fix": "Include url in the dependencies"
        },
        {
          "problem": "localStorage throws error",
          "cause": "Invalid JSON in storage",
          "fix": "Wrap JSON.parse in try and catch"
        },
        {
          "problem": "Both components share state",
          "cause": "Expecting a Hook to share state",
          "fix": "Each call creates its own state; use Context to share"
        },
        {
          "problem": "Infinite re-fetch",
          "cause": "Object or array created in the component as the dependency",
          "fix": "Pass a string url or memoise the object"
        }
      ],
      "notes": [
        "Wrong: a new options object every render causes repeated fetches",
        "Right: define it outside the component or inside the effect",
        "Mistake: forgetting the cleanup. The listener stays after the component is removed, which slowly builds up memory use and duplicate work.",
        "Mistake: returning a value from a Hook conditionally. Keep the return shape the same on every render so callers can rely on it."
      ],
      "solveIndependently": [
        "Log the Hook return values in the component to confirm the shape.",
        "Check the localStorage value in DevTools (Application tab, Local Storage).",
        "Test the Hook alone by using it in a tiny component before using it in a large page."
      ]
    },
    "checklist": [
      "I can write a custom Hook with the use prefix.",
      "I can return a clear shape from a Hook.",
      "I keep effects inside Hooks with cleanup.",
      "I can persist a value with local storage safely."
    ]
  },
  {
    "day": 17,
    "title": "CRUD Operations: Create, Read, Update and Delete Employees",
    "week": "Week 3 · Intermediate React Development",
    "weekNumber": 3,
    "plannedDate": "2027-01-19",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Almost every business application is CRUD underneath: staff records, orders, invoices, tickets. Interviewers ask candidates to build a small CRUD screen because it tests state, forms, lists, events and async code in one exercise.",
    "learningObjectives": [
      "How a CRUD screen combines a list, a form and a delete action.",
      "How to keep one form for both adding and editing.",
      "How to update the list on screen after each change.",
      "How to handle the loading, saving and error states of each action."
    ],
    "theory": [
      "The list is the read side. The form is the create and update side. The delete button is the remove side. The page keeps one array of records in state and changes it through three functions: add, update and remove.",
      "When the same form is used for adding and editing, the form receives the record being edited. If there is no record, the form creates a new one. This is called a mode: create mode or edit mode.",
      "Immutable updates matter here. Use map to replace one item and filter to remove one item. Do not push into the existing array, because React needs a new array to see the change."
    ],
    "syntaxRules": [
      "Give each record a stable id. Never use the array index as the key for records that can be removed or reordered.",
      "Replace an item with map: list.map((x) => (x.id === id ? updated : x)).",
      "Remove an item with filter: list.filter((x) => x.id !== id).",
      "Reset the form after a successful save, not before."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Add a record immutably",
        "lang": "js",
        "code": "setList((prev) => [...prev, { id: Date.now(), ...form }]);"
      },
      {
        "label": "Example 2: Update one record",
        "lang": "js",
        "code": "setList((prev) => prev.map((x) => (x.id === editingId ? { ...x, ...form } : x)));"
      },
      {
        "label": "Example 3: Delete one record",
        "lang": "js",
        "code": "setList((prev) => prev.filter((x) => x.id !== id));"
      },
      {
        "label": "Example 4: Edit mode decided by a selected id",
        "lang": "jsx",
        "code": "<h2>{editingId ? 'Edit employee' : 'Add employee'}</h2>"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create src/pages/EmployeeCrud.jsx. It lists employees, adds a new one, edits an existing one and deletes one. The data lives in state, so refreshing the page resets it; Day 16 shows how to persist it.",
      "files": [
        {
          "label": "src/pages/EmployeeCrud.jsx",
          "lang": "jsx",
          "code": "import { useState } from 'react';\n\nconst empty = { name: '', role: '', email: '' };\n\nfunction EmployeeCrud() {\n  const [people, setPeople] = useState([\n    { id: 1, name: 'Ravi Kumar', role: 'Developer', email: 'ravi@company.com' },\n  ]);\n  const [form, setForm] = useState(empty);\n  const [editingId, setEditingId] = useState(null);\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    if (!form.name.trim()) return;\n    if (editingId) {\n      setPeople(people.map((p) => (p.id === editingId ? { ...p, ...form } : p)));\n    } else {\n      setPeople([...people, { id: Date.now(), ...form }]);\n    }\n    cancelEdit();\n  };\n\n  const startEdit = (person) => { setEditingId(person.id); setForm({ name: person.name, role: person.role, email: person.email }); };\n  const cancelEdit = () => { setEditingId(null); setForm(empty); };\n  const remove = (id) => { if (window.confirm('Delete employee?')) { setPeople(people.filter((p) => p.id !== id)); if (editingId === id) cancelEdit(); } };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <h2>{editingId ? 'Edit employee' : 'Add employee'}</h2>\n      <input name=\"name\" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />\n      <button type=\"submit\">{editingId ? 'Save' : 'Add'}</button>\n    </form>\n  );\n}\nexport default EmployeeCrud;"
        }
      ],
      "steps": [
        "Step 1: The form object holds the three inputs. handleChange uses the name attribute to update the matching field.",
        "Step 2: editingId is null in create mode. startEdit copies a record into the form and stores its id.",
        "Step 3: handleSubmit validates first. In create mode it appends a record with a new id; in edit mode it replaces the matching record with map.",
        "Step 4: remove uses filter, then cancels edit mode if the record being edited was deleted.",
        "Step 5: cancelEdit resets everything, which keeps the form ready for the next action."
      ]
    },
    "expectedOutput": "The table shows the seeded employees. Adding a name, role and email appends a row. Clicking Edit fills the form and changes the heading to Edit employee. Saving updates that row only. Delete asks for confirmation and removes the row.",
    "realWorldApplication": "Admin panels for HR, stock control and customer records all use this pattern. The difference in production is that each change calls an API, and the screen waits for the server before updating the list.",
    "exercises": {
      "handsOnTask": "Add a Status column with values Active and On leave. Add a select input to the form for that field and make sure edit mode loads the correct value.",
      "miniProject": [
        {
          "type": "text",
          "text": "Turn the CRUD page into a version that calls the API. Use the employeeApi service from Day 15 for the list, add, update and delete calls, show a Saving... label, and show the server error if a call fails."
        },
        {
          "type": "box",
          "label": "src/pages/EmployeeCrudApi.jsx (solution outline with the full save function)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Test it: the jsonplaceholder API accepts writes but does not store them, so the new record shows with a fake id. Explain that in a comment, because it is how a real API test works without a backend."
        },
        {
          "type": "text",
          "text": "Build a Leave Request tracker on top of the CRUD page. Each record has an employee name, start date, end date and status (Pending, Approved, Rejected). Add a Status select to the form and an Approve and Reject button in each row that only changes the status field."
        },
        {
          "type": "box",
          "label": "src/components/LeaveRow.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "src/pages/LeaveTracker.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Test it: approve one pending request and confirm its buttons become disabled. Delete a row and confirm the count of rows goes down by one."
        },
        {
          "type": "text",
          "text": "Why this design: the row component receives callbacks, not the whole list. It cannot change other rows, which keeps each part easy to test."
        }
      ],
      "interviewQuestions": [
        "What is CRUD and where does it appear in real applications?",
        "Why must state updates be immutable?",
        "Why is the record id a better key than the array index?",
        "How would you use one form for both create and edit?",
        "What should a delete button do before removing the record?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Toggle the status of one record",
          "lang": "js",
          "code": "setRows((prev) => prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Delete many selected records",
          "lang": "js",
          "code": "setRows((prev) => prev.filter((r) => !selectedIds.includes(r.id)));"
        },
        {
          "type": "explanation",
          "text": "Explanation: both use map or filter on a new array, so React sees the change and redraws only what changed."
        }
      ],
      "dailyAssignment": "Complete the Status column and the API version. Write a short note explaining what the saving state protects the user from."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Edited row does not change",
          "cause": "Edit sets state but the list is not replaced",
          "fix": "Use map to return a new object for the matching id"
        },
        {
          "problem": "New row shows up twice",
          "cause": "Save called twice on double click",
          "fix": "Disable the button while saving"
        },
        {
          "problem": "Form keeps old values after save",
          "cause": "cancelEdit not called after success",
          "fix": "Reset the form only after a successful save"
        },
        {
          "problem": "Wrong row deleted",
          "cause": "Index used as key or as id",
          "fix": "Use the record id in filter"
        }
      ],
      "notes": [
        "Wrong: mutating the array",
        "Right: a new array"
      ],
      "solveIndependently": [
        "Log the people array and the editingId inside the handler to see what the function receives.",
        "Check that each row has a unique id in the React DevTools Components tab.",
        "Break the problem into the three actions and test each one alone before combining them."
      ]
    },
    "checklist": [
      "I can add, edit and delete a record in state.",
      "I update arrays immutably with map and filter.",
      "I use one form for both create and edit mode.",
      "I show a saving state and an error message for API calls."
    ]
  },
  {
    "day": 18,
    "title": "Search, Filter and Sort in Tables",
    "week": "Week 3 · Intermediate React Development",
    "weekNumber": 3,
    "plannedDate": "2027-01-20",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Users of dashboards and admin tools spend most of their time finding records. Good search, filter and sort save support calls. Companies check these features in interviews because they require careful handling of data and of edge cases such as empty results.",
    "learningObjectives": [
      "How to combine search, a department filter and a sort order in one list.",
      "How to derive the visible list from state instead of storing it.",
      "How to sort by text and by number, in both directions.",
      "How to show the result count so users know what they are seeing."
    ],
    "theory": [
      "Store the source data and the controls (search text, department, sort field, direction) in state. Compute the visible list from them on each render. Do not copy the filtered list into another state variable, because two copies can drift apart.",
      "Filtering keeps items that match. Sorting returns a new order. Use a copy before sorting, because Array.prototype.sort changes the array it is called on."
    ],
    "syntaxRules": [
      "Copy before sort: [...list].sort(compare).",
      "Use localeCompare for text sort so accented names order correctly.",
      "For numbers, subtract: (a, b) => a.age - b.age.",
      "Lowercase both sides when searching text."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Text filter",
        "lang": "js",
        "code": "const term = search.trim().toLowerCase();\nlist.filter((x) => x.name.toLowerCase().includes(term));"
      },
      {
        "label": "Example 2: Sort by name, A to Z and Z to A",
        "lang": "js",
        "code": "[...list].sort((a, b) => asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));"
      },
      {
        "label": "Example 3: Sort numbers",
        "lang": "js",
        "code": "[...list].sort((a, b) => asc ? a.years - b.years : b.years - a.years);"
      },
      {
        "label": "Example 4: Combine all three",
        "lang": "js",
        "code": "const visible = useMemo(() => {\n  return [...rows].filter(byDept).filter(byTerm).sort(byField);\n}, [rows, dept, term, sortField, asc]);"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create src/pages/EmployeeTable.jsx. It filters by name and department, sorts by name or years of service, and shows the count of visible rows.",
      "files": [
        {
          "label": "src/data/staff.js",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/pages/EmployeeTable.jsx",
          "lang": "jsx",
          "code": "const visible = useMemo(() => {\n  const term = search.trim().toLowerCase();\n  return [...staff]\n    .filter((s) => dept === 'All' || s.department === dept)\n    .filter((s) => s.name.toLowerCase().includes(term))\n    .sort((a, b) => {\n      const dir = asc ? 1 : -1;\n      return sortBy === 'years' ? (a.years - b.years) * dir : a.name.localeCompare(b.name) * dir;\n    });\n}, [dept, search, sortBy, asc]);"
        }
      ],
      "steps": [
        "Step 1: The four controls are four pieces of state. Changing any one of them re-runs the calculation.",
        "Step 2: The department list is built once, outside the component, from the data.",
        "Step 3: useMemo caches the visible list. It is recalculated only when a dependency changes.",
        "Step 4: filter runs twice, first for the department, then for the name. Then the copy is sorted.",
        "Step 5: The empty-state message appears when no rows remain, so the table is never blank without explanation."
      ]
    },
    "expectedOutput": "The table shows all five rows sorted A to Z. Choosing Engineering shows two rows. Typing \"ra\" narrows the list. Choosing Years and Descending puts Arjun Mehta first. An impossible search shows the empty message.",
    "realWorldApplication": "Order lists, support queues and HR directories all work this way. The sort and filter controls are often saved in local storage so a user returns to the same view.",
    "exercises": {
      "handsOnTask": "Add a minimum-years filter with a number input. Show only staff whose years are at least that value, and treat an empty input as zero.",
      "miniProject": [
        {
          "type": "text",
          "text": "Add a column header click that sorts by that column and toggles the direction. Keep the sort state in one object: { key, asc }."
        },
        {
          "type": "box",
          "label": "Solution: sort by header",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: one object holds both pieces of sort state, so they cannot get out of step. Clicking the same header twice reverses the order."
        },
        {
          "type": "text",
          "text": "Build a staff filter panel with three controls: a search box, a department select and a minimum-years input. Reset all three with one button. Show the active filter count as a badge."
        },
        {
          "type": "box",
          "label": "src/components/FilterPanel.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "src/pages/StaffFiltered.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: one filters object holds every control, so one setter and one reset cover the whole panel. Number inputs convert with Number(); the || 0 handles an empty box."
        },
        {
          "type": "text",
          "text": "Test it: set Minimum years to 5 and Department to Engineering. Only Arjun Mehta should remain. Press Reset and all five rows return."
        }
      ],
      "interviewQuestions": [
        "Why should the visible list be derived, not stored?",
        "Why copy an array before sorting it?",
        "What does useMemo cache and when does it recalculate?",
        "How do you sort numbers and text correctly?",
        "How would you handle a search with no results?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Filter by two fields",
          "lang": "js",
          "code": "rows.filter((r) => r.name.toLowerCase().includes(t) || r.email.toLowerCase().includes(t));"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Sort by two keys",
          "lang": "js",
          "code": "[...rows].sort((a, b) => a.department.localeCompare(b.department) || a.name.localeCompare(b.name));"
        },
        {
          "type": "explanation",
          "text": "Explanation: the || operator moves to the second key when the first keys are equal, which gives a stable two-level sort."
        }
      ],
      "dailyAssignment": "Complete the minimum-years filter and the header sort. Write a list of the four edge cases you tested, such as an empty search and equal values."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Original list changes order",
          "cause": "sort called without a copy",
          "fix": "Use [...list].sort or toSorted"
        },
        {
          "problem": "Search is case sensitive",
          "cause": "Only the typed text is lowercased",
          "fix": "Lowercase both name and term"
        },
        {
          "problem": "Numbers sort as text",
          "cause": "Compare with localeCompare",
          "fix": "Subtract numbers instead"
        },
        {
          "problem": "Visible list lags behind the input",
          "cause": "Copy stored in state and set in an effect",
          "fix": "Compute the list from state each render"
        }
      ],
      "notes": [
        "Wrong: duplicated state",
        "Right: derive it"
      ],
      "solveIndependently": [
        "Print the visible array with console.table to see the rows and their fields.",
        "Test the filter and sort functions alone in a small file before putting them in the component.",
        "Check the field names in the data. A typo such as yers gives NaN in the sort."
      ]
    },
    "checklist": [
      "I can combine search, filter and sort in one derived list.",
      "I copy arrays before sorting.",
      "I use useMemo for expensive derived lists.",
      "I show an empty state when no rows match."
    ]
  },
  {
    "day": 19,
    "title": "Authentication, Protected Routes and Role-Based Screens",
    "week": "Week 3 · Intermediate React Development",
    "weekNumber": 3,
    "plannedDate": "2027-01-21",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Every business application has login and permissions. Interviewers ask about protected routes because a common mistake is to hide a link while leaving the page open. Frontend checks improve the user experience, but the server must still enforce permissions.",
    "learningObjectives": [
      "The difference between authentication (who you are) and authorization (what you may do).",
      "How to store a signed-in user in Context and keep them signed in after a reload.",
      "How to protect routes so that signed-out users are sent to the login page.",
      "How to show different screens for different roles."
    ],
    "theory": [
      "Authentication checks identity. Authorization checks permission. In a React app, the frontend holds the signed-in user, decides which routes and buttons to show, and redirects users who are not allowed.",
      "A protected route is a component that renders its children only when a user exists. Otherwise it redirects to /login. The redirect uses the Navigate component, with replace so the back button does not return to the protected page.",
      "Important: a React route guard is a convenience, not security. Anyone can change the code in their browser. The API must check the token on every request."
    ],
    "syntaxRules": [
      "Keep the user in a Context so any page can read it with a hook.",
      "Use Navigate with replace to redirect after login or logout.",
      "Store only what the screens need. Never store passwords.",
      "Check the role with a list of allowed roles, not a single string comparison scattered through the code."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A route guard",
        "lang": "jsx",
        "code": "function RequireAuth({ children }) {\n  const { user } = useAuth();\n  if (!user) return <Navigate to=\"/login\" replace />;\n  return children;\n}"
      },
      {
        "label": "Example 2: Role check",
        "lang": "jsx",
        "code": "function RequireRole({ allowed, children }) {\n  const { user } = useAuth();\n  if (!allowed.includes(user.role)) return <p>Access denied</p>;\n  return children;\n}"
      },
      {
        "label": "Example 3: Show a button only for admins",
        "lang": "jsx",
        "code": "{user?.role === 'admin' && <button>Delete record</button>}"
      },
      {
        "label": "Example 4: Restore the user after a reload",
        "lang": "js",
        "code": "const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create the auth Context, a login page that uses a mock sign-in, and two protected pages. The mock sign-in accepts any email with the password \"demo123\" and assigns the role from the email address, so you can test both roles.",
      "files": [
        {
          "label": "src/context/AuthContext.jsx",
          "lang": "jsx",
          "code": "const AuthContext = createContext(null);\nexport function AuthProvider({ children }) {\n  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('auth_user') || 'null'));\n  const signIn = (email, password) => {\n    if (password !== 'demo123') throw new Error('Invalid credentials');\n    const role = email.startsWith('admin') ? 'admin' : 'staff';\n    const nextUser = { email, role };\n    localStorage.setItem('auth_user', JSON.stringify(nextUser));\n    setUser(nextUser);\n  };\n  const signOut = () => { localStorage.removeItem('auth_user'); setUser(null); };\n  return <AuthContext.Provider value={{ user, signIn, signOut }}>{children}</AuthContext.Provider>;\n}"
        },
        {
          "label": "src/pages/Login.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/App.jsx (routes)",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: AuthProvider loads any saved user once, using a function as the initial state.",
        "Step 2: signIn checks the mock password, stores the user, and updates state. Components re-render with the new user.",
        "Step 3: Login redirects to / when a user is already signed in, so the page is never shown twice.",
        "Step 4: RequireAuth and RequireRole decide what renders. They do not fetch or hide data by themselves.",
        "Step 5: navigate with replace means the login page is removed from the history stack."
      ]
    },
    "expectedOutput": "Opening / while signed out redirects to /login. Signing in with demo123 opens the dashboard. Reloading keeps the user. Opening /admin as a staff user shows the access message; as an admin, the admin panel opens.",
    "realWorldApplication": "Internal tools for HR, finance and support all have role-based screens. The real token check happens on the server, which rejects requests from users who lack permission even if the screen was reached.",
    "exercises": {
      "handsOnTask": "Add a Sign out button to the navbar that calls signOut and then sends the user to /login with replace.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build the complete sign-in flow: a protected dashboard, an admin-only page with a list of staff, and a Sign out button. Test with both a staff and an admin account."
        },
        {
          "type": "box",
          "label": "src/pages/AdminPanel.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "src/pages/Dashboard.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "interviewQuestions": [
        "What is the difference between authentication and authorization?",
        "Why is a React route guard not a security control on its own?",
        "Why use replace when redirecting after login?",
        "Where should the signed-in user be stored and why?",
        "How do you protect a route for one role only?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Redirect with the page the user wanted",
          "lang": "jsx",
          "code": "return <Navigate to=\"/login\" state={{ from: location }} replace />;"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Show a loading state while restoring the user",
          "lang": "jsx",
          "code": "if (restoring) return <p>Checking session...</p>;"
        },
        {
          "type": "explanation",
          "text": "Explanation: passing from in the router state lets the login page send the user back to the original page after sign-in."
        }
      ],
      "dailyAssignment": "Build the complete sign-in flow with both roles and the Sign out button. Write one paragraph explaining what the frontend guard protects and what it does not."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "useAuth error: must be used inside AuthProvider",
          "cause": "Hook called outside the provider",
          "fix": "Wrap the app in AuthProvider in main.jsx or App.jsx"
        },
        {
          "problem": "Redirect loop between / and /login",
          "cause": "Login redirects to / and / redirects to /login",
          "fix": "Check user state in both places before redirecting"
        },
        {
          "problem": "Back button returns to protected page",
          "cause": "Navigate or navigate without replace",
          "fix": "Use replace: true"
        },
        {
          "problem": "User is lost after reload",
          "cause": "State only in memory",
          "fix": "Restore from localStorage in the initial state"
        },
        {
          "problem": "Exercise",
          "cause": "1:",
          "fix": "Redirect with the page the user wanted"
        },
        {
          "problem": "Exercise",
          "cause": "2:",
          "fix": "Show a loading state while restoring the user"
        }
      ],
      "notes": [
        "Wrong: hiding the link but leaving the route open",
        "Right: guard the route as well"
      ],
      "solveIndependently": [
        "Open Application, then Local Storage, in DevTools to see the saved user.",
        "Check the user value with console.log inside the guard component.",
        "Test with a private window to confirm that a fresh visit shows the login page."
      ]
    },
    "checklist": [
      "I can explain authentication and authorization.",
      "I protect routes with a guard component.",
      "I check roles with a list.",
      "I know the server must enforce permissions."
    ]
  },
  {
    "day": 20,
    "title": "Reusable Components, Props Patterns and Composition",
    "week": "Week 3 · Intermediate React Development",
    "weekNumber": 3,
    "plannedDate": "2027-01-23",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "A design system is a set of reusable components. A team that builds a Button or a Modal once can use it in every page with the same look and behaviour. Interviewers ask about composition because it shows whether you can design an API for other developers.",
    "learningObjectives": [
      "How to design a component that works in many places.",
      "How children and composition let a parent control layout.",
      "How to use default props, rest props and prop validation with clear rules.",
      "How to build a reusable Card, Modal and Button set."
    ],
    "theory": [
      "A reusable component receives data and callbacks through props and does not know which page it sits in. This is called a presentational or dumb component.",
      "Composition means building a component by passing other components as children. The parent decides what goes inside. This is often better than adding many props like showHeader, showFooter and headerColor.",
      "Keep a small, clear props list. Pass only what the component needs."
    ],
    "syntaxRules": [
      "Destructure props in the function signature.",
      "Use default values with = in the destructuring.",
      "Pass children as normal JSX between the tags.",
      "Spread extra attributes with ...rest to forward them to the element."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A Card with children",
        "lang": "jsx",
        "code": "function Card({ title, footer, children }) {\n  return <div className=\"card\"><h3>{title}</h3><div>{children}</div>{footer && <footer>{footer}</footer>}</div>;\n}"
      },
      {
        "label": "Example 2: A Button with variants and rest props",
        "lang": "jsx",
        "code": "function Button({ variant = 'primary', children, ...rest }) {\n  return <button className={`btn btn-${variant}`} {...rest}>{children}</button>;\n}"
      },
      {
        "label": "Example 3: A Modal with composition",
        "lang": "jsx",
        "code": "function Modal({ open, onClose, children }) {\n  if (!open) return null;\n  return <div className=\"backdrop\" onClick={onClose}><div className=\"dialog\" onClick={(e) => e.stopPropagation()}>{children}</div></div>;\n}"
      },
      {
        "label": "Example 4: Prop with a fallback and a validation check",
        "lang": "jsx",
        "code": "function Avatar({ name = 'Guest' }) { return <span>{name.slice(0, 2).toUpperCase()}</span>; }"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create the reusable components in src/components/ui and use them on one page that shows employee cards inside a modal.",
      "files": [
        {
          "label": "src/components/ui/Card.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/components/ui/Button.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/components/ui/Modal.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/pages/EmployeeCards.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: Card decides its layout, but the content comes from children and the footer prop. Any page can put any content inside.",
        "Step 2: Button passes unknown props, such as onClick and disabled, to the real button element with ...rest.",
        "Step 3: Modal returns null when closed, so nothing is in the page or the accessibility tree.",
        "Step 4: stopPropagation on the dialog stops a click inside the modal from closing it.",
        "Step 5: The Escape key listener is removed in the cleanup, so closed modals stop listening."
      ]
    },
    "expectedOutput": "A grid of cards shows each employee. Clicking View opens a dialog with that person's details. Pressing Escape or the x button closes it. Clicking the backdrop closes it.",
    "realWorldApplication": "Companies such as banks and healthcare providers keep a shared component library so that a Button or Modal behaves the same in every product. Changing one file updates every screen.",
    "exercises": {
      "handsOnTask": "Add an Input component that shows a label, an error text and a required mark, and accepts ...rest props. Use it in the registration form from Day 11.",
      "miniProject": [
        {
          "type": "text",
          "text": "Build a Confirm dialog on top of Modal. It takes a message and two callbacks, and it is used before every delete action."
        },
        {
          "type": "box",
          "label": "src/components/ui/ConfirmDialog.jsx",
          "lang": "jsx",
          "code": "function ConfirmDialog({ open, message, onCancel, onConfirm }) {\n  return (\n    <Modal open={open} onClose={onCancel}>\n      <p>{message}</p>\n      <Button variant=\"ghost\" onClick={onCancel}>Cancel</Button>\n      <Button variant=\"danger\" onClick={onConfirm}>Delete</Button>\n    </Modal>\n  );\n}"
        },
        {
          "type": "text",
          "text": "Explanation: ConfirmDialog builds on Modal through composition. It adds no state of its own, so it stays predictable and easy to test."
        },
        {
          "type": "text",
          "text": "Test it: open the dialog, press Cancel and confirm the list is unchanged; open it again and press Delete to remove one card."
        },
        {
          "type": "text",
          "text": "Build a Tabs component with composition. The parent passes a list of tabs; each tab has a label and content. Only the active tab renders its content. Use it to split the employee page into Overview, Leave and Notes."
        },
        {
          "type": "box",
          "label": "src/components/ui/Tabs.jsx",
          "lang": "jsx",
          "code": "function Tabs({ tabs }) {\n  const [active, setActive] = useState(0);\n  return (\n    <div>\n      <div role=\"tablist\">\n        {tabs.map((t, i) => <button key={t.label} onClick={() => setActive(i)}>{t.label}</button>)}\n      </div>\n      <div>{tabs[active]?.content}</div>\n    </div>\n  );\n}"
        },
        {
          "type": "box",
          "label": "src/pages/EmployeeDetail.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: Tabs does not know what the tabs contain. The parent chooses the content, so Tabs can be reused for any page."
        },
        {
          "type": "text",
          "text": "Test it: switch between the three tabs and confirm only one panel is in the page. Type in Notes, switch to Overview and back: the text is lost, because the textarea unmounts. Explain why, and name one way to keep it (lift the state up to the parent)."
        }
      ],
      "interviewQuestions": [
        "What is composition in React and why prefer it to boolean props?",
        "Why forward ...rest props to the DOM element?",
        "What makes a component reusable?",
        "How would you make a Modal close on Escape safely?",
        "When would you use a default prop value?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: A badge with a tone prop",
          "lang": "jsx",
          "code": "function Badge({ tone = 'neutral', children }) { return <span className={`badge-${tone}`}>{children}</span>; }"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: A list that renders any item type",
          "lang": "jsx",
          "code": "function List({ items, renderItem }) { return <ul>{items.map((item) => <li key={item.id}>{renderItem(item)}</li>)}</ul>; }"
        },
        {
          "type": "explanation",
          "text": "Explanation: renderItem moves the decision about what each item looks like to the caller, which is a render prop pattern."
        }
      ],
      "dailyAssignment": "Build the Input component and use it in one form. Then write a list of the props each shared component accepts."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Button ignores onClick",
          "cause": "Prop not forwarded",
          "fix": "Pass ...rest to the button element"
        },
        {
          "problem": "Modal does not close on Escape",
          "cause": "Listener not added or open is false",
          "fix": "Add the listener only when open"
        },
        {
          "problem": "Props are undefined",
          "cause": "Wrong prop name in the parent",
          "fix": "Compare the names on both sides"
        },
        {
          "problem": "Too many boolean props",
          "cause": "Layout options added one by one",
          "fix": "Use children or a variant prop"
        }
      ],
      "notes": [
        "Wrong: many boolean props",
        "Right: composition"
      ],
      "solveIndependently": [
        "Use React DevTools to view the props of the component you suspect.",
        "Log the props object at the top of the component when a value is missing.",
        "Reduce the component to its smallest version and add props back one at a time."
      ]
    },
    "checklist": [
      "I design props as a small, clear API.",
      "I use children to let the parent control content.",
      "I forward extra attributes with ...rest.",
      "I can build a Modal and a Confirm dialog from shared parts."
    ]
  },
  {
    "day": 21,
    "title": "Debugging, Error Boundaries and the Week 3 Project Review",
    "week": "Week 3 · Intermediate React Development",
    "weekNumber": 3,
    "plannedDate": "2027-01-24",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Most of a developer's working time goes to finding and fixing bugs. Teams value engineers who can reproduce a bug, narrow it down and explain the fix. Error boundaries keep one broken widget from crashing the whole application.",
    "learningObjectives": [
      "A systematic method for finding React bugs.",
      "How to use React DevTools to inspect components and props.",
      "How an error boundary catches rendering errors and shows a fallback.",
      "How to review the Week 3 project against a checklist."
    ],
    "theory": [
      "A debugging method has four steps: reproduce the bug, find the smallest case, form one hypothesis, and test it. Change one thing at a time.",
      "An error boundary is a class component with componentDidCatch or static getDerivedStateFromError. It catches errors thrown while rendering its children. It does not catch errors in event handlers or async code; those need try and catch."
    ],
    "syntaxRules": [
      "Error boundaries must be class components. No Hook offers the same behaviour.",
      "Wrap risky parts of the page, not the whole app only.",
      "Log errors in componentDidCatch so they can be found later.",
      "Remove debug logs before you commit code."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A minimal error boundary",
        "lang": "jsx",
        "code": "class ErrorBoundary extends React.Component {\n  state = { hasError: false };\n  static getDerivedStateFromError() { return { hasError: true }; }\n  componentDidCatch(err, info) { console.error(err, info.componentStack); }\n  render() { return this.state.hasError ? <p>This section could not be shown.</p> : this.props.children; }\n}"
      },
      {
        "label": "Example 2: Wrapping one widget",
        "lang": "jsx",
        "code": "<ErrorBoundary><BrokenWidget data={items} /></ErrorBoundary>"
      },
      {
        "label": "Example 3: Catching an async error with try and catch",
        "lang": "js",
        "code": "try { await saveEmployee(data); } catch (err) { setError(err.message); }"
      },
      {
        "label": "Example 4: A temporary debug log with a label",
        "lang": "js",
        "code": "console.log('[EmployeeTable] visible:', visible.length);"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create an error boundary and a widget that fails on purpose when a value is wrong. The rest of the page keeps working.",
      "files": [
        {
          "label": "src/components/ErrorBoundary.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/components/BrokenWidget.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/pages/DebugPage.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: The button changes broken, so the widget receives either an array or a string.",
        "Step 2: When map runs on a string, React throws during rendering. The boundary catches it.",
        "Step 3: getDerivedStateFromError switches the boundary to its fallback view.",
        "Step 4: componentDidCatch logs the error with the component stack, which points to the failing component.",
        "Step 5: Try again clears the error state; the widget renders again when the data is valid."
      ]
    },
    "expectedOutput": "The page loads with two names. Clicking Send bad data replaces the widget with the message \"This section could not be shown.\" The paragraph below still displays. Clicking Try again after restoring the data shows the names again.",
    "realWorldApplication": "Dashboards, checkout flows and chat widgets each wrap their risky parts in a boundary, so an unexpected response from a third-party service does not blank the whole product.",
    "exercises": {
      "handsOnTask": "Add an ErrorBoundary around the employee table. Force an error by passing a missing field, then find it using the console stack and fix the data.",
      "miniProject": [
        {
          "type": "text",
          "text": "Review the Week 3 project. Check each feature: custom Hooks, useRef focus, CRUD, search and sort, protected routes, reusable components and an error boundary. Write one line of evidence for each."
        },
        {
          "type": "box",
          "label": "Week 3 review checklist (save as src/docs/week3-review.md)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Test it with the DevTools Console open. Any red error must be explained and fixed before the review is complete."
        },
        {
          "type": "text",
          "text": "Add a Retry button to a data panel that uses an error boundary. Keep the fallback visible until the user chooses to retry, and show a count of failed attempts."
        },
        {
          "type": "box",
          "label": "src/components/RetryBoundary.jsx",
          "lang": "jsx",
          "code": "class RetryBoundary extends React.Component {\n  state = { hasError: false };\n  static getDerivedStateFromError() { return { hasError: true }; }\n  render() {\n    if (this.state.hasError) {\n      return <button onClick={() => { this.setState({ hasError: false }); this.props.onRetry(); }}>Retry</button>;\n    }\n    return this.props.children;\n  }\n}"
        },
        {
          "type": "box",
          "label": "src/pages/RetryDemo.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: the resetKey changes the wrapper key, so React remounts the child tree after Retry. Without that, the child would stay in the same broken state."
        },
        {
          "type": "text",
          "text": "Test it: press Retry while the data is still bad; the attempt count goes up. Press Fix the data, then Retry; the list appears."
        }
      ],
      "interviewQuestions": [
        "What is an error boundary and what does it not catch?",
        "Why must error boundaries be class components?",
        "Describe your debugging steps for a blank page.",
        "How would you find which component caused a render error?",
        "When should a debug log be removed?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Reset a boundary when a key changes",
          "lang": "jsx",
          "code": "<ErrorBoundary key={resetKey}><DataPanel /></ErrorBoundary>"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Handle an error from a click",
          "lang": "jsx",
          "code": "const onClick = async () => { try { await submit(); } catch (e) { setErr(e.message); } };"
        },
        {
          "type": "explanation",
          "text": "Explanation: a changed key remounts the boundary, which clears its error state; try and catch handles errors that boundaries cannot see."
        }
      ],
      "dailyAssignment": "Complete the Week 3 review and fix any item that is not working. Write a short debugging log of one bug you fixed this week: symptom, cause, fix."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Boundary does not catch the error",
          "cause": "Error thrown in an event handler",
          "fix": "Use try and catch in the handler"
        },
        {
          "problem": "Whole page goes blank",
          "cause": "No boundary around the widget",
          "fix": "Wrap the widget, not only the page"
        },
        {
          "problem": "Stack trace is hard to read",
          "cause": "Minified build",
          "fix": "Test in development mode"
        },
        {
          "problem": "Warning about keys",
          "cause": "Map without a key",
          "fix": "Add key with a stable id"
        }
      ],
      "notes": [
        "Wrong: boundary used as a function",
        "Right: boundary wraps a component element"
      ],
      "solveIndependently": [
        "Read the first line of the error and the component names in the stack.",
        "Search the error text in the React documentation before asking for help.",
        "Write down the steps that reproduce the bug before you change any code."
      ]
    },
    "checklist": [
      "I can reproduce, narrow and test a bug.",
      "I wrap risky widgets in an error boundary.",
      "I use DevTools to inspect props and state.",
      "I completed the Week 3 review."
    ]
  },
  {
    "day": 22,
    "title": "Project Architecture: Organising a Real React Application",
    "week": "Week 4 · Real-World Development and Job Readiness",
    "weekNumber": 4,
    "plannedDate": "2027-01-25",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "A project with two hundred files needs a structure that a new developer can understand in an afternoon. Companies judge candidates on whether they can plan a project, not just write one component. Clear folders also make code review faster.",
    "learningObjectives": [
      "How to organise a React project by feature instead of by file type.",
      "Which folders belong to pages, components, services, hooks and context.",
      "How to keep data flow one-directional between layers.",
      "How to plan the Employee Management System before writing code."
    ],
    "theory": [
      "Layer by responsibility: the UI layer (pages and components) shows data; the state layer (Context and hooks) holds shared data; the service layer (API calls) talks to the server; the utilities layer holds pure functions such as validation.",
      "Data flows down through props and up through callbacks. A component should not call the API directly if a service can do it, because a service is easier to test and to replace.",
      "Feature folders group everything for one area, such as employees, leave and auth, so a change to leave rarely touches employees."
    ],
    "syntaxRules": [
      "One default export per component file, named the same as the file.",
      "Put API calls only in src/services.",
      "Import shared code with relative paths from a known root, or add an alias such as @ in the Vite config.",
      "Keep files short; split a component when it has more than one job."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A feature-folder layout",
        "lang": "text",
        "code": "src/\n  app/ (App.jsx, AppProviders.jsx)\n  features/\n    employees/\n    leave/\n    dashboard/\n  shared/\n    components/ (Layout.jsx)\n    utils/ (validation.js)"
      },
      {
        "label": "Example 2: A Vite alias for clean imports",
        "lang": "js",
        "code": "// vite.config.js\nresolve: { alias: { '@': '/src' } }"
      },
      {
        "label": "Example 3: A service that hides the API",
        "lang": "js",
        "code": "export async function getEmployeeCount() { const res = await http.get('/users'); return res.data.length; }"
      },
      {
        "label": "Example 4: A page that uses the service",
        "lang": "jsx",
        "code": "useEffect(() => { getEmployeeCount().then(setCount); }, []);"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Plan and create the folder skeleton for the Employee Management System. Each folder has an index-free layout: files are imported by their full path, so readers always see where code lives.",
      "files": [
        {
          "label": "src/app/App.jsx",
          "lang": "jsx",
          "code": "<Routes>\n  <Route path=\"/login\" element={<Login />} />\n  <Route element={<RequireAuth><Layout /></RequireAuth>}>\n    <Route path=\"/\" element={<Dashboard />} />\n    <Route path=\"/employees\" element={<Employees />} />\n    <Route path=\"/leave\" element={<LeavePage />} />\n  </Route>\n</Routes>"
        },
        {
          "label": "src/app/AppProviders.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/shared/components/Layout.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: App.jsx only declares routes. It contains no business logic, so anyone can read the whole navigation in one file.",
        "Step 2: AppProviders wraps the app with the state providers. Adding a new provider changes one file.",
        "Step 3: The nested route with an element of RequireAuth and Layout protects every child page with one guard.",
        "Step 4: Layout uses Outlet, which renders the matching child page inside the shared navigation.",
        "Step 5: The alias @ makes imports short and stable when files move."
      ]
    },
    "expectedOutput": "Signed-out users reach /login. Signed-in users see the side navigation and the Employees page. Clicking Leave changes the content but keeps the side navigation.",
    "realWorldApplication": "Large companies use feature folders so that teams own areas of the product. A payments team edits features/payments and the reviewers know where to look.",
    "exercises": {
      "handsOnTask": "Create the folder skeleton on your computer for the Employee Management System, add placeholder files, and write one sentence per folder explaining its job.",
      "miniProject": [
        {
          "type": "text",
          "text": "Add a Dashboard feature folder with one page and one service. The page shows the number of employees returned by the service, with loading and error states."
        },
        {
          "type": "box",
          "label": "src/features/dashboard/dashboardService.js",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "src/features/dashboard/Dashboard.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: the page never knows how the data is produced. When the real endpoint is ready, only dashboardService.js changes."
        },
        {
          "type": "text",
          "text": "Plan the full Employee Management System on paper first, then create the feature folders. List each feature, its route, its service and the shared components it needs."
        },
        {
          "type": "box",
          "label": "docs/architecture.md (planning template)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "src/shared/utils/validation.js",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: rules live in one pure file, so the form, the tests and the server-side notes can all point to the same definition. Pure functions are also the easiest code to test in an interview."
        }
      ],
      "interviewQuestions": [
        "Why organise by feature rather than only by file type?",
        "What belongs in a service file and what does not?",
        "What does Outlet do in a nested route?",
        "Why use an alias for imports?",
        "How would you find where a bug in the leave page starts?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Create a new feature with one route",
          "lang": "jsx",
          "code": "<Route path=\"/reports\" element={<ReportsPage />} />"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Replace a service without changing pages",
          "lang": "js",
          "code": "// Swap mock implementation inside dashboardService.js while keeping the exported function signature."
        },
        {
          "type": "explanation",
          "text": "Explanation: because pages import only the function name, the change is local to the service file."
        }
      ],
      "dailyAssignment": "Create the folder skeleton and the Dashboard feature. Write the skeleton as a tree in a text file and explain each folder."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Cannot find module with @",
          "cause": "Alias missing in Vite config",
          "fix": "Add resolve.alias and restart the dev server"
        },
        {
          "problem": "Circular import warning",
          "cause": "Two features import each other",
          "fix": "Move the shared code into shared/"
        },
        {
          "problem": "Fetch code copied in many pages",
          "cause": "No service layer",
          "fix": "Move the call into a service function"
        },
        {
          "problem": "Page has business rules and layout",
          "cause": "Too many jobs in one file",
          "fix": "Split into a page and a helper module"
        }
      ],
      "notes": [
        "Wrong: fetch inside a button handler in the JSX",
        "Right: call the service"
      ],
      "solveIndependently": [
        "Read the import path in the error and confirm the file exists with that exact case.",
        "Draw the folder tree on paper to spot which layer a file belongs to.",
        "Move one file at a time and run the app after each move."
      ]
    },
    "checklist": [
      "I organise code by feature and layer.",
      "I keep API calls in services.",
      "I use nested routes with Outlet for shared layouts.",
      "I can plan a project before I write code."
    ]
  },
  {
    "day": 23,
    "title": "Authorization, Tokens and Protected API Calls with Axios",
    "week": "Week 4 · Real-World Development and Job Readiness",
    "weekNumber": 4,
    "plannedDate": "2027-01-29",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Almost every company product calls a private API. Interceptors and central error handling are standard in those codebases, and interviewers ask how a team keeps tokens out of individual components.",
    "learningObjectives": [
      "How a token is sent with each request to prove who is signed in.",
      "How an Axios interceptor adds the token to every request in one place.",
      "How the app reacts to a 401 response by signing the user out.",
      "Why the server, not the frontend, makes the final permission decision."
    ],
    "theory": [
      "After sign-in, the server returns a token. The client sends it in the Authorization header as \"Bearer <token>\". The server checks the token and returns 401 when it is missing or expired, and 403 when the user is signed in but not allowed to do the action.",
      "Store the token where the client can reach it for requests. Local storage is simple but readable by any script on the page, so production systems prefer httpOnly cookies set by the server. Explain this trade-off in interviews.",
      "An interceptor is a function Axios runs before each request and after each response. It keeps the token logic out of components."
    ],
    "syntaxRules": [
      "Create one Axios instance with baseURL and timeout.",
      "Add the header in a request interceptor.",
      "Handle 401 in a response interceptor, not in every component.",
      "Never log tokens to the console in shared code."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A configured Axios instance",
        "lang": "js",
        "code": "export const http = axios.create({ baseURL: import.meta.env.VITE_API_URL, timeout: 8000 });"
      },
      {
        "label": "Example 2: Add the token before each request",
        "lang": "js",
        "code": "http.interceptors.request.use((config) => {\n  const token = localStorage.getItem('token');\n  if (token) config.headers.Authorization = `Bearer ${token}`;\n  return config;\n});"
      },
      {
        "label": "Example 3: Sign out on 401",
        "lang": "js",
        "code": "http.interceptors.response.use(\n  (res) => res,\n  (err) => {\n    if (err.response?.status === 401 && window.location.pathname !== '/login') {\n      localStorage.removeItem('token');\n      window.location.replace('/login');\n    }\n    return Promise.reject(normalize(err));\n  }\n);"
      },
      {
        "label": "Example 4: A call that uses the instance",
        "lang": "js",
        "code": "export const listEmployees = () => http.get('/users').then((r) => r.data);"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create the Axios instance, the interceptors and a service for employees. The service never reads localStorage itself; the interceptor does.",
      "files": [
        {
          "label": "src/shared/api/http.js",
          "lang": "js",
          "code": "import axios from 'axios';\nexport const http = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com', timeout: 8000 });\nhttp.interceptors.request.use((config) => {\n  const token = localStorage.getItem('token');\n  if (token) config.headers.Authorization = `Bearer ${token}`;\n  return config;\n});"
        },
        {
          "label": "src/features/employees/employeeService.js",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/features/employees/EmployeeList.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: The instance holds the base URL and timeout, so every service shares the same settings.",
        "Step 2: The request interceptor reads the token and adds the header only when a token exists.",
        "Step 3: The response interceptor redirects on 401 and passes a clean error object onward.",
        "Step 4: normalize turns different error shapes into one shape the UI can show.",
        "Step 5: The active flag in EmployeeList stops a late response from updating an unmounted page."
      ]
    },
    "expectedOutput": "The employee list loads from the server. If the network is off, the page shows Network error. Clearing the token and calling the API produces the login page after the 401 response.",
    "realWorldApplication": "Payroll, banking and booking apps all use one request layer that adds tokens, retries safe requests and turns errors into messages for the user.",
    "exercises": {
      "handsOnTask": "Add a request for one employee by id, and show a Not found message when the server returns 404.",
      "miniProject": [
        {
          "type": "text",
          "text": "Add a leave request service with create and list functions, both using the same instance. Show a Saving... label during the create call and disable the button while saving."
        },
        {
          "type": "box",
          "label": "src/features/leave/leaveService.js",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "src/features/leave/LeaveForm.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Test it: submit an empty reason and see the message. Submit a valid reason and see Saving... for a moment. The jsonplaceholder server does not store data, so the new item shows a fake id; say so in your notes."
        },
        {
          "type": "text",
          "text": "Add a Logout flow that clears the token through the auth service, cancels any pending request, and redirects with replace. Confirm that the Back button cannot return to the protected page."
        },
        {
          "type": "box",
          "label": "src/features/auth/authService.js",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "src/features/auth/LogoutButton.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Test it: log in, log out, then press Back. The browser should show the login page, not the employees page. Explain why replace prevents that."
        },
        {
          "type": "text",
          "text": "Note on the test: jsonplaceholder returns a fake response for /posts, so the demo token is used. The real login endpoint returns a real token."
        }
      ],
      "interviewQuestions": [
        "What is the difference between 401 and 403?",
        "What is an Axios interceptor and why use one?",
        "Where should a token be stored and what are the trade-offs?",
        "Why must the server enforce permissions?",
        "How do you stop a late response from updating an unmounted component?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Retry a failed GET once",
          "lang": "js",
          "code": "if (config.method === 'get' && !config._retry) { config._retry = true; return http(config); }"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Cancel a request with AbortController",
          "lang": "js",
          "code": "const ctrl = new AbortController();\nhttp.get('/users', { signal: ctrl.signal });"
        },
        {
          "type": "explanation",
          "text": "Explanation: the retry flag prevents an infinite loop; abort stops work the user no longer needs."
        }
      ],
      "dailyAssignment": "Build the leave service and form with the shared instance. Write down which file reads the token and why it is not a component."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Every request returns 401",
          "cause": "Header missing or wrong format",
          "fix": "Use exactly \"Bearer \" plus the token"
        },
        {
          "problem": "Token still sent after sign out",
          "cause": "Token not removed from storage",
          "fix": "Remove it in signOut and in the 401 handler"
        },
        {
          "problem": "Redirect loop on login page",
          "cause": "401 handler redirects while already on /login",
          "fix": "Skip the redirect when the path is /login"
        },
        {
          "problem": "Error object has no message",
          "cause": "Raw Axios error passed to the UI",
          "fix": "Use normalize in the interceptor"
        }
      ],
      "notes": [
        "Wrong: token logic in every component",
        "Right: one interceptor"
      ],
      "solveIndependently": [
        "Open the Network tab and inspect the Authorization header of the failing request.",
        "Check the status code first: 401 means identity, 403 means permission.",
        "Call the same endpoint with a tool such as curl or the browser to separate client and server faults."
      ]
    },
    "checklist": [
      "I can explain 401 and 403.",
      "I add tokens in one interceptor.",
      "I normalise errors before the UI sees them.",
      "I know the server must enforce permissions."
    ]
  },
  {
    "day": 24,
    "title": "Backend Integration: Django REST and Laravel APIs",
    "week": "Week 4 · Real-World Development and Job Readiness",
    "weekNumber": 4,
    "plannedDate": "2027-01-30",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Most React jobs involve a separate backend. Teams in Django and Laravel shops expect frontend developers to read API documentation, use a proxy and handle the error shapes the backend produces.",
    "learningObjectives": [
      "How a React app talks to a Django REST Framework or Laravel API.",
      "How to match frontend models to the JSON the backend returns.",
      "How to handle pagination, validation errors and empty states from the API.",
      "How to run the frontend and backend together during development."
    ],
    "theory": [
      "Django REST Framework (DRF) exposes models through serializers and viewsets. Laravel exposes controllers and resources. Both return JSON. Validation errors usually come back with status 422 in Laravel and 400 in DRF, with a field-by-field message.",
      "In development, Vite can proxy /api to the backend, which avoids browser CORS errors. In production, the same domain or a configured CORS rule handles the request."
    ],
    "syntaxRules": [
      "Read the API contract first: the URLs, the methods, the fields and the error shape.",
      "Map backend field names to frontend names in one service function.",
      "Show backend validation messages next to the matching field.",
      "Use the proxy in development, not hard-coded localhost URLs in components."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Vite proxy to Django on port 8000",
        "lang": "js",
        "code": "server: { proxy: { '/api': 'http://127.0.0.1:8000' } }"
      },
      {
        "label": "Example 2: Vite proxy to Laravel on port 8000",
        "lang": "js",
        "code": "server: { proxy: { '/api': { target: 'http://127.0.0.1:8000', changeOrigin: true } } }"
      },
      {
        "label": "Example 3: Map a Django employee to the UI model",
        "lang": "js",
        "code": "const toEmployee = (row) => ({ id: row.id, name: row.full_name, department: row.dept_name });"
      },
      {
        "label": "Example 4: Read a validation error",
        "lang": "js",
        "code": "const fieldErrors = err.response?.data ?? {}; // DRF 400 or Laravel 422"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create an employee service that works with a Django-style API through the /api proxy, maps the fields, and returns validation errors for the form.",
      "files": [
        {
          "label": "src/features/employees/employeeApi.js",
          "lang": "js",
          "code": "export const toEmployee = (d) => ({ id: d.id, name: d.full_name, email: d.email, department: d.department });\nexport async function listEmployees(page = 1) {\n  const { data } = await http.get(`/api/employees/?page=${page}`);\n  return { items: data.results.map(toEmployee), hasNext: Boolean(data.next) };\n}"
        },
        {
          "label": "src/features/employees/EmployeeForm.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: toEmployee is the only place that knows the backend field names. The UI uses clean names.",
        "Step 2: listEmployees returns hasNext so the page can show a Next button without reading the raw response.",
        "Step 3: saveEmployee maps the form back to backend names before sending.",
        "Step 4: The form shows the first message for each field returned by the backend.",
        "Step 5: The fallback message appears when the error has no field data, such as a network failure."
      ]
    },
    "expectedOutput": "With the backend running, the employee list loads through /api. Submitting an empty name shows the backend message under the name field. A successful save clears the form and adds the row.",
    "realWorldApplication": "Companies with Django or Laravel backends have frontend teams who write mapping functions like toEmployee, so that a backend rename does not break the whole UI.",
    "exercises": {
      "handsOnTask": "Write a mapping function for a Laravel response that uses data and meta keys for pagination, and return the same shape as listEmployees.",
      "miniProject": [
        {
          "type": "text",
          "text": "Create a mock backend with a small Express or json-server file if you do not have Django or Laravel running. Use it through the same /api proxy so the React code does not change when the real backend arrives."
        },
        {
          "type": "box",
          "label": "mock-server/db.json",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "Run in a terminal (json-server is a real package)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Test it: the Vite proxy forwards /api/employees to port 8000. Adding an employee with an empty name returns an error from json-server only if you add a validation rule; note that json-server does not validate, so you should write the error case in the mock or move to the real backend."
        },
        {
          "type": "text",
          "text": "Build an employee search that calls the API with a debounced term. Show Searching... while waiting, and show the server message for any error. Use the debounce Hook from Day 16."
        },
        {
          "type": "box",
          "label": "src/features/employees/EmployeeSearch.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: the debounce waits for a pause in typing, and the abort cancels the previous request. Together they prevent many requests and out-of-order results."
        },
        {
          "type": "text",
          "text": "Test it: type quickly and watch the Network tab. Only one or two requests should appear."
        }
      ],
      "interviewQuestions": [
        "How does a Vite proxy avoid CORS errors in development?",
        "Why map backend fields in a service rather than in the component?",
        "What is the difference between DRF and Laravel validation responses?",
        "How would you show a field error from the server?",
        "What should a frontend do when the backend returns 500?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Load all pages",
          "lang": "js",
          "code": "let page = 1, all = [], hasNext = true;\nwhile (hasNext) { const res = await listEmployees(page++); all.push(...res.items); hasNext = res.hasNext; }"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Turn a field error list into one message",
          "lang": "js",
          "code": "const msg = Object.values(fieldErrors).flat().join(' ');"
        },
        {
          "type": "explanation",
          "text": "Explanation: the loop stops when hasNext is false; flat() joins nested arrays of messages into one string."
        }
      ],
      "dailyAssignment": "Connect the employee list and form to your mock server or the real backend. Write down the mapping for each field."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "CORS error in the browser",
          "cause": "Frontend calls the backend directly on another port",
          "fix": "Use the /api proxy in development"
        },
        {
          "problem": "Undefined field in the UI",
          "cause": "Backend name differs from the UI name",
          "fix": "Map in one function, then use the mapped name"
        },
        {
          "problem": "404 on the list endpoint",
          "cause": "Missing trailing slash (Django default)",
          "fix": "Use the exact path in the API docs"
        },
        {
          "problem": "Validation message missing",
          "cause": "Reading the wrong part of the error",
          "fix": "Log err.response.data and read the field key"
        }
      ],
      "notes": [
        "Wrong: calling the backend directly with a hard-coded port",
        "Right: a relative path through the proxy"
      ],
      "solveIndependently": [
        "Open the Network tab and read the response body, not only the status code.",
        "Test the endpoint alone with curl or the browser to see the exact JSON.",
        "Compare the response with the mapping function field by field."
      ]
    },
    "checklist": [
      "I read the API contract before coding.",
      "I map backend names in one place.",
      "I use the dev proxy for /api.",
      "I show backend validation messages next to fields."
    ]
  },
  {
    "day": 25,
    "title": "Global State with Context and useReducer",
    "week": "Week 4 · Real-World Development and Job Readiness",
    "weekNumber": 4,
    "plannedDate": "2027-01-31",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Large apps have state used by many screens, such as the signed-in user, the selected company, notifications and cart items. Teams use a reducer so every change goes through one function, which makes bugs easier to trace and tests easier to write.",
    "learningObjectives": [
      "When shared state needs a reducer instead of several useState calls.",
      "How to write a reducer with clear action types.",
      "How to expose state and actions through a Context and a custom hook.",
      "How to decide what belongs in global state and what stays local."
    ],
    "theory": [
      "useReducer takes a reducer (state, action) => newState and an initial state. Components send actions with dispatch. A reducer must be pure: no fetch calls, no random values, no mutation.",
      "Use global state only for data shared by several distant components. Keep form inputs, open or closed toggles and hover effects in local state.",
      "Context passes the value down the tree. It re-renders consumers when the value changes, so keep the value stable and split unrelated data into separate providers when needed."
    ],
    "syntaxRules": [
      "Action types are constants or strings, such as ADD_LEAVE.",
      "Return a new object or array from the reducer; never mutate the old state.",
      "Memoise the context value with useMemo when it contains objects.",
      "Throw in the custom hook when used outside the provider."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A reducer",
        "lang": "js",
        "code": "function leaveReducer(state, action) {\n  switch (action.type) {\n    case 'APPROVE': return state.map((r) => (r.id === action.id ? { ...r, status: 'Approved' } : r));\n    case 'REJECT': return state.map((r) => (r.id === action.id ? { ...r, status: 'Rejected' } : r));\n    default: return state;\n  }\n}"
      },
      {
        "label": "Example 2: Using dispatch",
        "lang": "jsx",
        "code": "dispatch({ type: 'APPROVE', id: request.id });"
      },
      {
        "label": "Example 3: A context value with useMemo",
        "lang": "jsx",
        "code": "const value = useMemo(() => ({ leaves, dispatch }), [leaves]);"
      },
      {
        "label": "Example 4: The hook guard",
        "lang": "js",
        "code": "if (!ctx) throw new Error('useLeave must be used inside LeaveProvider');"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create a leave store with a reducer, a provider and a hook. The Leave page and the Dashboard both read the same list, so approving a request on one page updates the count on the other.",
      "files": [
        {
          "label": "src/features/leave/leaveStore.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/features/leave/LeavePage.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/features/dashboard/DashboardCount.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: The reducer decides every change. Components only send actions.",
        "Step 2: useReducer returns the current state and dispatch. dispatch is stable between renders.",
        "Step 3: The value object is memoised, so consumers re-render only when the leave list changes.",
        "Step 4: The hook throws a clear error when a component is outside the provider.",
        "Step 5: Two separate pages read the same state, so they stay in agreement without passing props."
      ]
    },
    "expectedOutput": "The Leave page lists two requests. Approving the pending one removes its button and updates the Pending count on the Dashboard page without a reload.",
    "realWorldApplication": "Cart totals, notification counts and the current user are typical global state. A reducer keeps the rules for those changes in one file that reviewers can read.",
    "exercises": {
      "handsOnTask": "Add a REJECT action and a Reject button. Make sure a rejected request cannot be approved later.",
      "miniProject": [
        {
          "type": "text",
          "text": "Add a Notifications feature: each approve or reject adds a message to a notifications list in the same store, and a bell badge shows the unread count. Clicking the bell marks all messages as read."
        },
        {
          "type": "box",
          "label": "Reducer additions",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "src/features/notifications/Bell.jsx (solution)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: the notification state is a separate reducer with its own provider, so leave and notifications do not affect each other. Each feature owns one store."
        },
        {
          "type": "text",
          "text": "Test it: approve a request, see the badge go to 1, click the bell, and see the badge disappear."
        },
        {
          "type": "text",
          "text": "Build a Theme store with useReducer that holds light or dark mode and a Toggle button in the navbar. Persist the choice to localStorage inside the provider, not in the components."
        },
        {
          "type": "box",
          "label": "src/features/theme/themeStore.jsx",
          "lang": "jsx",
          "code": "const init = () => { try { return localStorage.getItem('theme') || 'light'; } catch { return 'light'; } };\nconst [theme, dispatch] = useReducer((s, a) => (a.type === 'TOGGLE' ? (s === 'light' ? 'dark' : 'light') : s), null, init);"
        },
        {
          "type": "box",
          "label": "src/features/theme/ThemeToggle.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: the third argument to useReducer is an initializer. It reads storage once, and an effect writes the value after every change. The try blocks handle browsers that block storage."
        },
        {
          "type": "text",
          "text": "Test it: toggle to dark, reload, and confirm the theme stays dark. Clear the storage key in DevTools and reload to see the default."
        }
      ],
      "interviewQuestions": [
        "When would you choose useReducer over useState?",
        "Why must a reducer be pure?",
        "What belongs in global state and what should stay local?",
        "Why memoise a context value?",
        "How would you split a large context?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Count by status with one pass",
          "lang": "js",
          "code": "const counts = leaves.reduce((acc, l) => ({ ...acc, [l.status]: (acc[l.status] || 0) + 1 }), {});"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Undo the last action",
          "lang": "js",
          "code": "// Store { past: [], present } in reducer state and pop from past on UNDO."
        },
        {
          "type": "explanation",
          "text": "Explanation: the first reduces an array to a count object; the second keeps the previous state in a history list."
        }
      ],
      "dailyAssignment": "Build the Notifications store and connect the bell to the navbar. Write a list of which state is global and which is local in your project."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Consumer does not update",
          "cause": "Mutated state object",
          "fix": "Return a new array or object from the reducer"
        },
        {
          "problem": "Every component re-renders on any change",
          "cause": "One huge context value",
          "fix": "Split contexts by feature"
        },
        {
          "problem": "Hook error outside provider",
          "cause": "Provider missing above the component",
          "fix": "Move the provider into AppProviders"
        },
        {
          "problem": "Action does nothing",
          "cause": "Unknown action type",
          "fix": "Check the spelling and the default case"
        }
      ],
      "notes": [
        "Wrong: mutating in the reducer",
        "Right: returning a new array"
      ],
      "solveIndependently": [
        "Log every action and the new state in a temporary reducer wrapper.",
        "Check the action type spelling against the reducer switch.",
        "Use React DevTools to inspect the provider value."
      ]
    },
    "checklist": [
      "I write pure reducers with clear action types.",
      "I dispatch actions instead of setting state from many places.",
      "I memoise context values.",
      "I keep local UI state out of global stores."
    ]
  },
  {
    "day": 26,
    "title": "Tables, Pagination, Modals and Forms in Real Screens",
    "week": "Week 4 · Real-World Development and Job Readiness",
    "weekNumber": 4,
    "plannedDate": "2027-02-01",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Admin screens show thousands of records. Companies expect developers to load pages from the server, keep the URL in sync and avoid sending everything to the browser. Modals and tables are used in almost every internal tool.",
    "learningObjectives": [
      "How to build a data table with pagination that works with a server.",
      "How to open a modal for create and edit actions.",
      "How to keep the page number in the URL so it survives a reload.",
      "How to reset pagination when filters change."
    ],
    "theory": [
      "Client-side pagination slices an array already in memory. Server-side pagination asks the API for one page at a time. Use server-side pagination when the data is large.",
      "The URL is a good place for shared view state such as page, search text and sort order. useSearchParams from React Router reads and writes those values.",
      "A modal is a dialog that traps focus while open. Close it with Escape, a close button or a successful save."
    ],
    "syntaxRules": [
      "Read the page with Number(searchParams.get(\"page\")) || 1.",
      "Set the page to 1 when a filter changes.",
      "Disable the Next button when there is no next page.",
      "Return focus to the button that opened the modal when it closes."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Read and write the page in the URL",
        "lang": "js",
        "code": "const [searchParams, setSearchParams] = useSearchParams();\nconst page = Number(searchParams.get('page')) || 1;"
      },
      {
        "label": "Example 2: Reset the page when the search changes",
        "lang": "js",
        "code": "const onSearch = (q) => setSearchParams({ q, page: '1' });"
      },
      {
        "label": "Example 3: Client-side slice",
        "lang": "js",
        "code": "const PAGE_SIZE = 5;\nconst rows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);"
      },
      {
        "label": "Example 4: Open and close a modal",
        "lang": "jsx",
        "code": "const openerRef = useRef(null);\n// On close: openerRef.current?.focus();"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Create a paged employee table with a search box in the URL, Previous and Next buttons, and an edit modal. The data is sliced on the client for this exercise; the notes explain the server version.",
      "files": [
        {
          "label": "src/features/employees/EmployeeTable.jsx",
          "lang": "jsx",
          "code": "const pageCount = Math.max(1, Math.ceil(filtered.length / 5));\nconst pageRows = filtered.slice((page - 1) * 5, page * 5);\n<button disabled={page >= pageCount} onClick={() => setSearchParams({ q, page: String(page + 1) })}>Next</button>"
        },
        {
          "label": "src/features/employees/EditModal.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: The page number and search text live in the URL, so a shared link opens the same view.",
        "Step 2: filtered is calculated once per change of rows or search, using useMemo.",
        "Step 3: Pagination slices the filtered rows. The page count is at least one, so an empty result still shows Page 1 of 1.",
        "Step 4: A new search resets the page to 1, so the user never lands on an empty page.",
        "Step 5: The modal receives one row and a close callback. It keeps its own draft name, so cancelling discards changes."
      ]
    },
    "expectedOutput": "Twelve rows show as three pages of five. Typing a name in the search returns to page 1 with fewer rows. Opening Edit shows a dialog; Cancel closes it without a change. Refreshing the page keeps the search and page in the URL.",
    "realWorldApplication": "Admin panels, order histories and audit logs all use URL-based paging and filters, so support staff can send a link to a colleague.",
    "exercises": {
      "handsOnTask": "Add a Sort by name button that toggles ascending and descending. Store the direction in the URL with a sort parameter.",
      "miniProject": [
        {
          "type": "text",
          "text": "Turn the paged table into a server-side version. Ask the API for page and q, and show the total count from the response. Use a fake response function that returns a slice so the UI code is the same as for a real backend."
        },
        {
          "type": "box",
          "label": "src/features/employees/fakeApi.js",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "Use in the table (the key changes)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: the effect depends on page and q, which come from the URL. Changing either one refetches, and the active flag ignores old responses."
        },
        {
          "type": "text",
          "text": "Add a Export view button that opens a modal listing the current page of employees as a table, with a Close button that returns focus to the Export button."
        },
        {
          "type": "box",
          "label": "src/features/employees/ExportModal.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: the focus moves into the dialog when it opens, and Escape or the Close button closes it. Put the opener back in focus in the parent when the modal unmounts, so keyboard users do not lose their place."
        },
        {
          "type": "text",
          "text": "Test it: open the dialog with the keyboard only, press Escape, and confirm focus returns to the Export button."
        }
      ],
      "interviewQuestions": [
        "What is the difference between client-side and server-side pagination?",
        "Why keep the page number in the URL?",
        "How do you reset pagination when filters change?",
        "How should focus behave when a modal closes?",
        "Why pass a row to the modal instead of its index?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Page numbers with ellipsis",
          "lang": "js",
          "code": "// Build compact array like [1, '...', page - 1, page, page + 1, '...', total]."
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Confirm before closing a dirty modal",
          "lang": "js",
          "code": "const tryClose = () => { if (!dirty || window.confirm('Discard unsaved changes?')) onClose(); };"
        },
        {
          "type": "explanation",
          "text": "Explanation: the first builds a compact page list; the second protects unsaved input."
        }
      ],
      "dailyAssignment": "Build the paged table with the URL search and the edit modal. Test the Previous and Next buttons at the first and last page."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Page number is a string",
          "cause": "URL params are always strings",
          "fix": "Convert with Number()"
        },
        {
          "problem": "Empty page after search",
          "cause": "Page not reset to 1",
          "fix": "Reset page inside the search handler"
        },
        {
          "problem": "Modal stays open after save",
          "cause": "Missing close call",
          "fix": "Call onClose after success"
        },
        {
          "problem": "Focus lost after modal closes",
          "cause": "Focus not returned",
          "fix": "Store the opener and focus it on close"
        }
      ],
      "notes": [
        "Wrong: storing the page in plain state",
        "Right: the URL holds the page"
      ],
      "solveIndependently": [
        "Print the page count and the sliced rows with console.table.",
        "Check the URL in the address bar after each click.",
        "Test with an empty list to confirm the empty row and Page 1 of 1."
      ]
    },
    "checklist": [
      "I keep page and search in the URL.",
      "I reset the page when a filter changes.",
      "I can build a modal with focus returned on close.",
      "I know when to paginate on the server."
    ]
  },
  {
    "day": 27,
    "title": "Responsive UI, Styling Options and Accessibility",
    "week": "Week 4 · Real-World Development and Job Readiness",
    "weekNumber": 4,
    "plannedDate": "2027-02-02",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Most users open products on phones. Companies expect frontend developers to make screens that adapt, to use a shared style system and to meet accessibility rules, which many customers and laws require.",
    "learningObjectives": [
      "How to build layouts that work on phones, tablets and desktops.",
      "How to use CSS Grid and Flexbox for common page structures.",
      "Three styling options: plain CSS, CSS modules, and utility frameworks such as Bootstrap or Tailwind.",
      "How to check basic accessibility with the keyboard and labels."
    ],
    "theory": [
      "A responsive layout changes with screen width. Mobile-first CSS starts with one column and adds columns with a min-width media query.",
      "Flexbox arranges items in one direction. Grid arranges items in rows and columns. Use Flexbox for a toolbar and Grid for a card layout.",
      "Accessibility means every control has a name, every action works with the keyboard, and colour is not the only signal."
    ],
    "syntaxRules": [
      "Start with mobile styles, then add @media (min-width: 768px).",
      "Use minmax and auto-fill for flexible card grids.",
      "Give every input a label or aria-label.",
      "Use real buttons and links, not clickable divs."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A responsive card grid",
        "lang": "css",
        "code": ".cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1rem; }"
      },
      {
        "label": "Example 2: A toolbar with Flexbox",
        "lang": "css",
        "code": ".toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.75rem; }"
      },
      {
        "label": "Example 3: CSS Modules",
        "lang": "jsx",
        "code": "import styles from './Button.module.css';\nreturn <button className={styles.primary}>Save</button>;"
      },
      {
        "label": "Example 4: A visible focus style",
        "lang": "css",
        "code": "button:focus-visible, a:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Make the employee dashboard responsive. The sidebar becomes a top bar on small screens, the cards reflow from one column to three, and every control has a label and a focus style.",
      "files": [
        {
          "label": "src/styles/app.css",
          "lang": "css",
          "code": ".shell { display: grid; grid-template-columns: 1fr; }\n@media (min-width: 900px) { .shell { grid-template-columns: 240px 1fr; } }"
        },
        {
          "label": "src/shared/components/Layout.jsx (labels and landmarks)",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: Variables define the colours once, so a theme change touches one place.",
        "Step 2: The base styles are for phones. The shell is one column and the navigation is a horizontal strip.",
        "Step 3: At 640 px the grid moves to two columns. At 900 px the shell becomes a sidebar layout and the cards become three columns.",
        "Step 4: The focus style is visible for keyboard users and hidden for mouse users with :focus-visible.",
        "Step 5: Landmarks such as nav and main help screen-reader users jump between sections."
      ]
    },
    "expectedOutput": "On a phone, the navigation is a row of links and the cards stack in one column. On a wide screen, a sidebar appears and the cards sit in three columns. Tabbing through the page shows a blue outline on each control.",
    "realWorldApplication": "Companies test every release at phone width and check keyboard use. Accessibility problems found late are costly, so teams build them in from the start.",
    "exercises": {
      "handsOnTask": "Resize the browser slowly from 360 px to 1280 px. Note the width at which each layout changes, and fix any element that overflows.",
      "miniProject": [
        {
          "type": "text",
          "text": "Add a responsive table: on small screens each row becomes a stacked card with the column name shown before each value. Use data-label attributes and CSS only."
        },
        {
          "type": "box",
          "label": "Responsive table CSS",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "Table row with labels",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: the cells keep their semantics for screen readers, and CSS only changes how they look on narrow screens."
        },
        {
          "type": "text",
          "text": "Test it: resize to 375 px and confirm no horizontal scrolling and that each value has a label."
        },
        {
          "type": "text",
          "text": "Make the Leave page responsive. On phones, each leave request is a card with a status badge at the top. On tablets and above, the same data is a table. Use one component that renders both layouts from the same data, with CSS deciding which one shows."
        },
        {
          "type": "box",
          "label": "src/features/leave/LeaveResponsive.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "box",
          "label": "src/styles/leave.css",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: both layouts exist in the HTML, which keeps the data in one place. CSS hides the one that does not fit the screen. Screen readers still read the visible version."
        },
        {
          "type": "text",
          "text": "Test it: resize from 375 px to 1024 px and confirm the cards change into a table at 768 px."
        }
      ],
      "interviewQuestions": [
        "What is mobile-first CSS?",
        "When would you use Flexbox and when Grid?",
        "What is the difference between CSS Modules and global CSS?",
        "How do you make a custom button keyboard accessible?",
        "What are the advantages and risks of a utility framework such as Tailwind or Bootstrap?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: A sticky header",
          "lang": "css",
          "code": ".header { position: sticky; top: 0; z-index: 10; background: #fff; }"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Visually hidden label text",
          "lang": "css",
          "code": ".sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); }"
        },
        {
          "type": "explanation",
          "text": "Explanation: the sticky header stays at the top while scrolling; the sr-only class keeps a label for screen readers without showing it."
        }
      ],
      "dailyAssignment": "Make one page responsive and check it at 375, 768 and 1280 px. Write one sentence for each width describing the layout."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Page scrolls sideways on phones",
          "cause": "Fixed-width element",
          "fix": "Use max-width: 100% and flexible units"
        },
        {
          "problem": "Media query has no effect",
          "cause": "Wrong order or max-width instead of min-width",
          "fix": "Use mobile-first min-width queries"
        },
        {
          "problem": "Focus outline missing",
          "cause": "outline: none on the button",
          "fix": "Keep a visible focus style"
        },
        {
          "problem": "CSS Module class undefined",
          "cause": "Wrong import or class name",
          "fix": "Check styles.className in the module file"
        }
      ],
      "notes": [
        "Wrong: a fixed width",
        "Right: a flexible width"
      ],
      "solveIndependently": [
        "Use the device toolbar in DevTools to test common widths.",
        "Find the element causing horizontal scroll by checking its width in the Elements panel.",
        "Turn off one rule at a time to see which one changes the layout."
      ]
    },
    "checklist": [
      "I write mobile-first CSS with min-width queries.",
      "I choose Flexbox or Grid for the right job.",
      "I keep a visible focus style.",
      "I label every form control."
    ]
  },
  {
    "day": 28,
    "title": "Error Handling, Testing with Vitest and React Testing Library",
    "week": "Week 4 · Real-World Development and Job Readiness",
    "weekNumber": 4,
    "plannedDate": "2027-02-03",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Teams that test well change code with confidence. Interviewers ask about testing in most frontend roles, and a candidate who can show tests for a form, a service and an error state stands out.",
    "learningObjectives": [
      "How to test components the way users use them.",
      "How to write unit tests for pure functions and component tests for screens.",
      "How to mock the API so tests do not need a server.",
      "How to handle and show errors so users can recover."
    ],
    "theory": [
      "Vitest runs tests quickly and works with Vite. React Testing Library renders a component and lets you query it by its role or label, the way a user finds it.",
      "Test behaviour, not implementation: check that the message appears after a failed save, not that a certain state variable was set.",
      "Mock the network at the service boundary with vi.fn or vi.mock, so each test controls the response."
    ],
    "syntaxRules": [
      "Install with: npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom.",
      "Add test: { environment: \"jsdom\" } to the Vite config.",
      "Query by role first: getByRole(\"button\", { name: /save/i }).",
      "Use await screen.findByText for content that appears after a promise."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: A unit test for a pure function",
        "lang": "js",
        "code": "test('rejects empty name', () => {\n  expect(validateRegistration({ name: '  ', email: 'a@b.com', phone: '1234567890' }).name).toBe('Full name is required');\n});"
      },
      {
        "label": "Example 2: Render and click",
        "lang": "jsx",
        "code": "render(<Counter />);\nawait userEvent.click(screen.getByRole('button', { name: /\\+1/i }));"
      },
      {
        "label": "Example 3: A mocked service",
        "lang": "js",
        "code": "vi.mock('./employeeService');\nlistEmployees.mockResolvedValue([{ id: 1, name: 'Asha Rao' }]);"
      },
      {
        "label": "Example 4: Test an error message",
        "lang": "jsx",
        "code": "listEmployees.mockRejectedValue(new Error('Network error'));\nrender(<EmployeeList />);\nexpect(await screen.findByText(/network error/i)).toBeInTheDocument();"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Write tests for the validation function, the employee list with a loading and error state, and the leave form. The tests use a mocked service so they run offline.",
      "files": [
        {
          "label": "vite.config.js (test section)",
          "lang": "js",
          "code": "test: { environment: 'jsdom', setupFiles: './src/test/setup.js' }"
        },
        {
          "label": "src/test/setup.js",
          "lang": "js",
          "code": "import '@testing-library/jest-dom';"
        },
        {
          "label": "src/features/employees/EmployeeList.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/features/employees/EmployeeList.test.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/features/leave/LeaveForm.test.jsx",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: setupFiles loads the jest-dom matchers, such as toBeInTheDocument, for every test file.",
        "Step 2: vi.mock replaces the service module, so the component receives whatever response the test sets.",
        "Step 3: The first test waits for the names with findByText, which retries until the promise resolves.",
        "Step 4: The error test checks the visible message a user would read, not an internal state value.",
        "Step 5: The form test runs the empty and valid paths in one test, which mirrors a real user session."
      ]
    },
    "expectedOutput": "Running npx vitest run shows three passing tests for EmployeeList and one for LeaveForm. Changing the expected text in one test makes that test fail with a clear message.",
    "realWorldApplication": "Continuous integration runs these tests on every pull request. A failing test stops a broken change before it reaches customers.",
    "exercises": {
      "handsOnTask": "Write a test for the employee search from Day 23 that checks the request is sent only after the user pauses typing. Use vi.useFakeTimers for the debounce.",
      "miniProject": [
        {
          "type": "text",
          "text": "Write a test file for the validation function with at least five cases: empty name, invalid email, valid form, both invalid, and trimmed spaces. Then run the tests and fix any failing case by correcting the code, not the test."
        },
        {
          "type": "box",
          "label": "src/shared/utils/validation.test.js",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: each test has one behaviour and a clear name. When a test fails, its name says which rule broke."
        },
        {
          "type": "text",
          "text": "Add an error boundary and a retry to the employee list, then write a test that proves the retry works. The test renders a component that throws on the first attempt and succeeds on the second."
        },
        {
          "type": "box",
          "label": "src/features/employees/FlakyWidget.test.jsx",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: the test checks what the user sees before and after the retry. The console spy keeps the expected error from cluttering the test output."
        },
        {
          "type": "text",
          "text": "Note: import vi from vitest in this file, as the other tests do, or the spy will not run."
        }
      ],
      "interviewQuestions": [
        "What is the difference between unit and component tests?",
        "Why query by role instead of by class name?",
        "How do you test an error state?",
        "Why mock the service layer?",
        "What does findBy do that getBy does not?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Test a button that is disabled while saving",
          "lang": "jsx",
          "code": "expect(screen.getByRole('button', { name: /saving/i })).toBeDisabled();"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Test that a function is called with the right arguments",
          "lang": "js",
          "code": "expect(createLeave).toHaveBeenCalledWith({ reason: 'Family event' });"
        },
        {
          "type": "explanation",
          "text": "Explanation: both tests check observable behaviour: a disabled control and the data sent to the service."
        }
      ],
      "dailyAssignment": "Write the five validation tests and run npx vitest run. Record the number of tests that pass on the first run and what you changed to make the rest pass."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Cannot find toBeInTheDocument",
          "cause": "jest-dom setup file missing",
          "fix": "Add setupFiles and import the matchers"
        },
        {
          "problem": "document is not defined",
          "cause": "Environment not jsdom",
          "fix": "Set test.environment to jsdom"
        },
        {
          "problem": "Test passes but screen is wrong",
          "cause": "Querying a hidden element or wrong text",
          "fix": "Query by role and name, then read the output"
        },
        {
          "problem": "Act warning about state updates",
          "cause": "Async update after the test ends",
          "fix": "Use findBy or await the action"
        }
      ],
      "notes": [
        "Wrong: checking internal state",
        "Right: checking what the user sees"
      ],
      "solveIndependently": [
        "Read the diff printed by Vitest; it shows the expected and received values.",
        "Run one test with npx vitest run -t \"name\" to isolate it.",
        "Use screen.debug() to print the rendered HTML at the point of failure."
      ]
    },
    "checklist": [
      "I can configure Vitest with jsdom.",
      "I query components by role and name.",
      "I mock the service layer in component tests.",
      "I test error and empty states, not only the happy path."
    ]
  },
  {
    "day": 29,
    "title": "Production Build, Deployment and Git and GitHub Workflow",
    "week": "Week 4 · Real-World Development and Job Readiness",
    "weekNumber": 4,
    "plannedDate": "2027-02-04",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "A React app must be built before it is shared with users. Teams expect frontend developers to ship safely, roll back a bad release and work with pull requests. These steps are a normal part of every job.",
    "learningObjectives": [
      "How to create a production build with Vite and read its output.",
      "How to set environment variables for development and production.",
      "How to deploy a React app to a static host and handle client-side routes.",
      "How to use Git branches, commits and pull requests in a team."
    ],
    "theory": [
      "npm run build compiles and minifies the app into the dist folder. npm run preview serves dist locally so you can test the production version.",
      "Environment variables that start with VITE_ are available in code through import.meta.env. Never put secret keys in the frontend, because anyone can read the built files.",
      "Static hosts serve files only. A deep link such as /leave needs a rewrite rule that returns index.html, so React Router can take over."
    ],
    "syntaxRules": [
      "Use import.meta.env.VITE_API_URL in code, and define it in .env.production.",
      "Commit .env.example, not .env with real values.",
      "Create a feature branch for each change, then open a pull request.",
      "Write commit messages in the imperative: Add leave form."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: Environment files",
        "lang": "text",
        "code": "# .env.example\nVITE_API_URL=https://api.example.com"
      },
      {
        "label": "Example 2: Read it in code",
        "lang": "js",
        "code": "const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';"
      },
      {
        "label": "Example 3: Netlify rewrite for client routes",
        "lang": "text",
        "code": "/* /index.html 200"
      },
      {
        "label": "Example 4: Git basics",
        "lang": "bash",
        "code": "git checkout -b feat/leave-form\ngit add .\ngit commit -m \"Add leave form\"\ngit push -u origin feat/leave-form"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Prepare the employee app for release: a production build, environment files, the static host rewrite, and a deployment checklist you can run before every release.",
      "files": [
        {
          "label": "package.json (scripts)",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "vite.config.js (production base path)",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "scripts/release-check.sh",
          "lang": "bash",
          "code": "set -e\nnpm ci\nnpx vitest run\nnpm run build"
        },
        {
          "label": ".gitignore (minimum)",
          "lang": "jsx",
          "code": ""
        }
      ],
      "steps": [
        "Step 1: The build step checks the code, bundles it and writes dist. Errors here are real errors; fix them before release.",
        "Step 2: The environment file chooses the backend URL for each mode, so the same code works in both places.",
        "Step 3: The release script stops at the first failing test or build, which keeps broken code out of production.",
        "Step 4: The rewrite rule sends every path to index.html, so /leave opens the React app.",
        "Step 5: The branch and pull request steps let a reviewer check the change before it reaches main."
      ]
    },
    "expectedOutput": "npm run build prints a list of files in dist with their sizes and finishes with built in a number of seconds. npm run preview opens the production app at a local address; deep links work after the rewrite is in place.",
    "realWorldApplication": "Teams deploy many times a day. Each change goes through a branch, a review, automated tests and a build before the host publishes it.",
    "exercises": {
      "handsOnTask": "Run npm run build, open the dist folder, and find the largest file. Write one sentence explaining what makes it large.",
      "miniProject": [
        {
          "type": "text",
          "text": "Deploy the employee app to a free static host of your choice. Set VITE_API_URL in the host settings, add the rewrite rule, and test a deep link such as /leave after a refresh. Write the release steps in a file called RELEASE.md."
        },
        {
          "type": "box",
          "label": "RELEASE.md (template)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: a written checklist turns a risky manual task into a repeatable one, and the rollback step means a failed release has a known exit."
        },
        {
          "type": "text",
          "text": "Build a deployment dry run: install from a clean copy, run the tests, build, and preview. Write down every step that failed and how you fixed it."
        },
        {
          "type": "box",
          "label": "scripts/clean-check.sh",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: npm ci installs exactly the versions in the lock file, which catches the common problem of a project that works only on one machine. The curl check confirms a deep link responds."
        },
        {
          "type": "text",
          "text": "Test it: run the script from a fresh clone. If it fails, fix the cause, record it in RELEASE.md, and run it again until every step passes."
        }
      ],
      "interviewQuestions": [
        "What does npm run build produce?",
        "Why must secrets never go into the frontend?",
        "Why does a deep link need a rewrite on a static host?",
        "How do you roll back a bad release?",
        "What makes a good pull request description?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Read a value with a fallback",
          "lang": "js",
          "code": "const api = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: A commit that fixes one thing",
          "lang": "bash",
          "code": "git commit -m \"Fix phone digit validation on blur\" "
        },
        {
          "type": "explanation",
          "text": "Explanation: the fallback keeps local development working when the variable is missing; a single-purpose commit is easy to review and to revert."
        }
      ],
      "dailyAssignment": "Deploy the app and write RELEASE.md. Open a branch, make one small change, and open a pull request with a description of what changed and how you tested it."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "404 on refresh for /leave",
          "cause": "No rewrite rule on the host",
          "fix": "Add the rewrite that returns index.html"
        },
        {
          "problem": "API URL is undefined in production",
          "cause": "Variable not set or missing VITE_ prefix",
          "fix": "Rename to VITE_API_URL and rebuild"
        },
        {
          "problem": "Blank page after deploy",
          "cause": "Wrong base path",
          "fix": "Check base in vite.config.js"
        },
        {
          "problem": "Secret key visible in the bundle",
          "cause": "Secret placed in a VITE_ variable",
          "fix": "Move the secret to the backend"
        }
      ],
      "notes": [
        "Wrong: a secret in the frontend",
        "Right: the frontend calls your backend, which holds the secret"
      ],
      "solveIndependently": [
        "Read the build output: the file name and line number point to the problem.",
        "Run npm run preview before deploying, so the production build is tested locally.",
        "Check the browser console on the live site; source maps show the original code."
      ]
    },
    "checklist": [
      "I can produce and preview a production build.",
      "I keep secrets out of the frontend.",
      "I configure a rewrite for client routes.",
      "I use branches and pull requests with clear messages."
    ]
  },
  {
    "day": 30,
    "title": "Final Revision and the Capstone: Employee Management System",
    "week": "Week 4 · Real-World Development and Job Readiness",
    "weekNumber": 4,
    "plannedDate": "2027-02-05",
    "studyTime": "5:30 PM to 6:30 PM",
    "durationMinutes": 60,
    "description": "Hiring managers look for a finished project that they can run, read and discuss. A candidate who can explain the architecture, the state, the API layer, the tests and the deployment is usually ready for a junior or mid- level role.",
    "learningObjectives": [
      "How the 29 days fit together into one application.",
      "How to test your own knowledge with a revision checklist.",
      "How to present the capstone project in an interview.",
      "What to practise next after this book."
    ],
    "theory": [
      "The Employee Management System combines the skills of the whole book: components and props, state and Context, forms with validation, routing with protected pages, API calls through a service and interceptor, tables with search and pagination, responsive layout and tests.",
      "A good capstone explains its decisions. Be ready to say why a feature lives where it does, why a value is in global state or local state, and where a rule is enforced."
    ],
    "syntaxRules": [
      "Keep each feature in its own folder.",
      "Test pure rules and the main user flows.",
      "Write a README that explains how to run, test and deploy the app.",
      "Label every form control and check the keyboard path before calling a feature done."
    ],
    "practicalExamples": [
      {
        "label": "Example 1: The capstone route map",
        "lang": "text",
        "code": "/login (public)\n/ (protected -> Dashboard)\n/employees (protected -> EmployeeList + CRUD + Search/Pagination)\n/leave (protected -> LeavePage + Global Store)\n/admin (protected + admin role -> AdminPanel)"
      },
      {
        "label": "Example 2: A README skeleton",
        "lang": "markdown",
        "code": "# Employee Management System\n## Setup\n`npm install && npm run dev`\n## Tests\n`npx vitest run`\n## Build\n`npm run build`"
      },
      {
        "label": "Example 3: A one-minute demo script",
        "lang": "text",
        "code": "1. Sign in as admin -> land on Dashboard\n2. Search & paginate Employees -> open Edit modal\n3. Approve Leave request -> watch Dashboard badge update\n4. Sign out -> confirm Back button stays on /login"
      }
    ],
    "practicalNotes": [],
    "codeExamples": {
      "intro": "Assemble the capstone checklist and run the final review. The checklist below is what a reviewer checks before the project is called finished.",
      "files": [
        {
          "label": "docs/capstone-checklist.md",
          "lang": "jsx",
          "code": ""
        },
        {
          "label": "src/app/App.jsx (final route shape)",
          "lang": "jsx",
          "code": "<AppProviders>\n  <Routes>\n    <Route path=\"/login\" element={<Login />} />\n    <Route element={<RequireAuth><Layout /></RequireAuth>}>\n      <Route path=\"/\" element={<Dashboard />} />\n      <Route path=\"/employees\" element={<Employees />} />\n      <Route path=\"/leave\" element={<LeavePage />} />\n      <Route path=\"/admin\" element={<RequireRole allowed={['admin']}><AdminPanel /></RequireRole>} />\n    </Route>\n    <Route path=\"*\" element={<NotFound />} />\n  </Routes>\n</AppProviders>"
        }
      ],
      "steps": [
        "Step 1: The route shape shows the whole app at a glance. A reviewer can see which pages are protected.",
        "Step 2: The checklist turns the book into concrete evidence. Each item maps to one day.",
        "Step 3: The demo script is the story you tell an interviewer, in the order a user would see it.",
        "Step 4: The README answers the first questions a new developer asks.",
        "Step 5: Running the tests and the build last proves the project still works after every change."
      ]
    },
    "expectedOutput": "A reviewer can clone the project, run npm install, npm test and npm run dev, and follow the demo script without asking you a question.",
    "realWorldApplication": "Teams review new projects with a checklist like this one. The habits in it, such as tests, a README and a build step, are what separate a demo from a product.",
    "exercises": {
      "handsOnTask": "Run the demo script yourself, time it, and fix any step that is confusing or broken.",
      "miniProject": [
        {
          "type": "text",
          "text": "Present the capstone in ten minutes: a two-minute overview, a five-minute demo following the script, and a three-minute walk through one file you are proud of and one decision you would change. Record yourself to check the timing."
        },
        {
          "type": "box",
          "label": "Interview talking points (fill in your own)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: a short, honest list of trade-offs shows the reviewer that you understand the project, which is often more valuable than a long list of features."
        },
        {
          "type": "text",
          "text": "Write a one-page project summary for your portfolio: the problem, the features, the architecture in three bullet points, the tests you wrote, and what you would improve next. Keep it to one page and link it from your README."
        },
        {
          "type": "box",
          "label": "docs/PORTFOLIO.md (template)",
          "lang": "jsx",
          "code": ""
        },
        {
          "type": "text",
          "text": "Explanation: a reviewer reads the summary in two minutes. The next-steps section shows that you already think about the project after it works."
        },
        {
          "type": "text",
          "text": "Check it: ask a friend who has not seen the project to read the summary and run the demo. Note every question they ask and answer it in the README."
        }
      ],
      "interviewQuestions": [
        "Walk me through how a request travels from a button click to the screen.",
        "Which state is global in your project and why?",
        "How do you protect a route, and what does the server still need to check?",
        "How did you test your project?",
        "What would you improve first, and why?"
      ],
      "codingExercises": [
        {
          "type": "exercise",
          "label": "Exercise 1: Add a new protected page in three steps",
          "lang": "text",
          "code": "1. Create feature page under src/features/<name>/\n2. Add <Route> inside RequireAuth in src/app/App.jsx\n3. Add NavLink in Layout.jsx"
        },
        {
          "type": "exercise",
          "label": "Exercise 2: Explain a bug fix in one sentence",
          "lang": "text",
          "code": "Fixed stale search results by passing an AbortController signal in useEffect cleanup so earlier responses never overwrite newer queries."
        },
        {
          "type": "explanation",
          "text": "Explanation: a three-step recipe shows the project structure; a one-sentence bug summary shows you can communicate clearly with a team."
        }
      ],
      "dailyAssignment": "Complete the capstone checklist, record your ten-minute presentation, and write a short plan for the next three months of practice."
    },
    "debugging": {
      "mistakes": [
        {
          "problem": "Project works on one machine only",
          "cause": "Missing install step or hard-coded URL",
          "fix": "Use .env files and document npm install"
        },
        {
          "problem": "Tests pass but the app is broken",
          "cause": "Tests check implementation, not behaviour",
          "fix": "Add a test for the visible user flow"
        },
        {
          "problem": "Demo fails in front of an interviewer",
          "cause": "No rehearsal and no fallback data",
          "fix": "Rehearse twice; keep seeded data for offline demos"
        },
        {
          "problem": "Reviewer cannot find a feature",
          "cause": "Files spread across many folders",
          "fix": "Follow the feature folder structure"
        }
      ],
      "notes": [
        "Wrong: a README with no run steps",
        "Right: a README a stranger can follow"
      ],
      "solveIndependently": [
        "Start from the checklist: any unchecked item is the next task.",
        "Use the README steps on a clean copy of the project to find missing steps.",
        "Compare with the feature folder structure from Day 22 when a file is hard to find."
      ]
    },
    "checklist": [
      "I can explain the architecture of my project.",
      "I can run, test and build the app from a clean copy.",
      "I can demonstrate every feature in the demo script.",
      "I can name the trade-offs and the next improvements."
    ]
  }
];
