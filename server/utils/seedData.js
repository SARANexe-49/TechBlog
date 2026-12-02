// Sample articles for the blog.
// cat = category number (0 to 6, same order as categoryNames in seed.js)
// days = how many days ago it was published
// each section is [heading, paragraph, list (or null), code (or null)]

var articles = [
  // ---------- Artificial Intelligence and Machine Learning (cat 1) ----------
  {
    title: "Getting Started with Machine Learning",
    cat: 1,
    tags: ["Machine Learning", "Python", "Beginners"],
    views: 310,
    days: 40,
    featured: false,
    intro: "Machine learning lets computers find patterns in data instead of following hand-written rules. If you can write a Python loop, you can start learning it today.",
    sections: [
      ["The three main types", "Supervised learning learns from labelled examples, unsupervised learning finds structure in unlabelled data, and reinforcement learning learns by trial and reward.", ["Supervised: spam detection, price prediction", "Unsupervised: grouping customers", "Reinforcement: game playing, robotics"]],
      ["A simple workflow", "Almost every project follows the same steps: collect data, clean it, split it into training and test sets, train a model and check how it performs on unseen data. Most of your time will go into cleaning data, not building models."],
      ["Your first model", "scikit-learn is the easiest place to begin because the same fit and predict pattern works for many algorithms.", null, `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

model = RandomForestClassifier()
model.fit(X_train, y_train)
print(model.score(X_test, y_test))`]
    ]
  },
  {
    title: "Prompt Engineering: How to Talk to AI Models Effectively",
    cat: 1,
    tags: ["Prompt Engineering", "LLM", "Generative AI"],
    views: 920,
    days: 3,
    featured: true,
    intro: "A prompt is simply the instruction you give to an AI model. Small changes in how you write it can change the quality of the answer a lot.",
    sections: [
      ["Be clear about the task", "Say exactly what you want, who the answer is for and how long it should be. A vague prompt like 'tell me about Python' gets a vague answer.", ["State the task in the first line", "Mention the audience (beginner, manager, expert)", "Ask for a format (bullets, table, steps)"]],
      ["Give context and examples", "A model does not know your project unless you tell it. Paste the important details and show one example of the output you expect.", null, `Weak prompt:
Explain REST APIs.

Better prompt:
Explain REST APIs to a final year student who knows basic Python.
Use one real-world example and keep it under 150 words.`],
      ["Improve step by step", "Treat the first answer as a draft. Ask the model to shorten it, change the tone or fix one specific part. This is usually faster than rewriting the whole prompt from the beginning."]
    ]
  },
  {
    title: "Advanced Prompt Engineering: Few-Shot and Chain of Thought",
    cat: 1,
    tags: ["Prompt Engineering", "LLM"],
    views: 540,
    days: 9,
    featured: false,
    intro: "Once you know the basics, a few patterns can make your prompts much more reliable. Two of the most useful are few-shot examples and step by step reasoning.",
    sections: [
      ["Few-shot prompting", "You show the model two or three solved examples before asking your real question. It copies the pattern, which is very helpful for classification and formatting tasks.", null, `Classify the sentiment.

Review: The battery lasts all day. -> Positive
Review: The screen cracked in a week. -> Negative
Review: Delivery was quick and the packing was neat. ->`],
      ["Chain of thought", "For maths, logic or planning problems, ask the model to work through the problem step by step before it gives the final answer. Showing the steps often reduces simple mistakes and helps you find where the reasoning went wrong."],
      ["Constraints and output format", "Tell the model what not to do and what shape the answer must have, for example valid JSON with fixed keys. Always check the output in your code, because even a good prompt can return something unexpected."]
    ]
  },
  {
    title: "How Large Language Models Actually Work",
    cat: 1,
    tags: ["LLM", "Generative AI", "Deep Learning"],
    views: 760,
    days: 6,
    featured: false,
    intro: "Large language models look like they understand language, but at the core they predict the next piece of text. Knowing this one idea explains both their strengths and their mistakes.",
    sections: [
      ["Tokens, not words", "Text is split into small pieces called tokens. The model reads a sequence of tokens, predicts which token is most likely to come next and repeats this to build a full answer."],
      ["Training in two stages", "First the model is pre-trained on a huge amount of text to learn grammar, facts and patterns. After that it is fine-tuned with human feedback so that it follows instructions and gives helpful answers."],
      ["Why they make mistakes", "The model is built to produce likely text, not to check facts. That is why it can sound confident and still be wrong, so important answers should always be verified.", ["Made-up facts or sources", "Limited memory (context window)", "Knowledge stops at the training date"]]
    ]
  },
  {
    title: "Retrieval Augmented Generation (RAG) Explained",
    cat: 1,
    tags: ["RAG", "LLM", "Vector Database"],
    views: 680,
    days: 4,
    featured: true,
    intro: "A language model only knows what it saw during training. RAG fixes this by fetching the relevant documents first and giving them to the model along with the question.",
    sections: [
      ["The basic pipeline", "Your documents are split into chunks, converted into lists of numbers called embeddings and stored in a vector database. When a user asks a question, the closest chunks are found and added to the prompt.", ["Split documents into chunks", "Create embeddings and store them", "Search similar chunks for each question", "Send the question and chunks to the model"]],
      ["Why use RAG", "It lets a model answer from your own company data without retraining. Answers can also point to the source document, which makes them easier to trust and to check."],
      ["Common problems", "Poor chunking and weak search are the usual reasons for bad answers, not the model itself. Test the search step separately and tell the model to say 'I don't know' when the documents do not contain the answer."]
    ]
  },
  {
    title: "Computer Vision Basics with OpenCV and YOLO",
    cat: 1,
    tags: ["Computer Vision", "Python", "YOLO"],
    views: 430,
    days: 12,
    featured: false,
    intro: "Computer vision teaches computers to understand images and video. With OpenCV and YOLO you can build a working object detector in a single afternoon.",
    sections: [
      ["What OpenCV does", "OpenCV is a library for reading images, resizing them, changing colours and drawing on frames. It handles the basic image work that every vision project needs.", null, `import cv2

image = cv2.imread('photo.jpg')
gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
cv2.imshow('Gray photo', gray)
cv2.waitKey(0)`],
      ["Object detection with YOLO", "YOLO stands for You Only Look Once. It looks at the whole image in one pass and returns boxes, class names and confidence scores, which makes it fast enough for live video."],
      ["Tips for real projects", "Good data matters more than a bigger model, so collect clear and varied images first. Test on new images that the model has never seen before you trust the accuracy numbers."]
    ]
  },
  {
    title: "AI Agents: What They Are and Where They Fail",
    cat: 1,
    tags: ["AI Agents", "LLM", "Automation"],
    views: 390,
    days: 15,
    featured: false,
    intro: "An AI agent is a language model that can use tools and take several steps to finish a goal. It is more than a chatbot, but it also brings new ways to fail.",
    sections: [
      ["How an agent works", "The model reads the goal, decides which tool to call (like search or a database query), looks at the result and decides the next step. This loop continues until the task is complete.", ["Plan the next step", "Call a tool", "Read the result", "Repeat or finish"]],
      ["Where agents fail", "Small errors add up over many steps, and an agent can get stuck in a loop or pick the wrong tool. Costs also grow quickly because every step is another model call."],
      ["Building them safely", "Start with a narrow task and only a few tools. Limit the number of steps, log every action and ask a human to approve anything that cannot be undone, such as sending an email or deleting data."]
    ]
  },
  {
    title: "Evaluating ML Models: Accuracy Is Not Enough",
    cat: 1,
    tags: ["Machine Learning", "Data Science", "Beginners"],
    views: 260,
    days: 21,
    featured: false,
    intro: "Imagine a model that is 95 percent accurate. It sounds great until you learn that only 5 percent of the data was positive and the model says negative every time.",
    sections: [
      ["Precision and recall", "Precision tells you how many predicted positives were correct. Recall tells you how many real positives the model found. Which one matters more depends on the problem.", ["Spam filter: high precision, so real mails are not lost", "Disease screening: high recall, so cases are not missed"]],
      ["Use a confusion matrix", "A confusion matrix shows true positives, false positives, true negatives and false negatives in one table. It makes the kind of mistakes your model makes easy to see."],
      ["Always keep a test set", "Never judge a model on the data it trained on. Keep a separate test set, and use cross validation when the dataset is small, so the score reflects real use.", null, `from sklearn.metrics import classification_report

predictions = model.predict(X_test)
print(classification_report(y_test, predictions))`]
    ]
  },
  {
    title: "Prompt Injection: The New Security Problem for AI Apps",
    cat: 1,
    tags: ["Prompt Engineering", "Security", "LLM"],
    views: 480,
    days: 8,
    featured: false,
    intro: "Prompt injection happens when text from a user or a web page tricks an AI app into ignoring its original instructions. It is one of the main security problems for applications built on language models.",
    sections: [
      ["How it happens", "The model cannot always tell the difference between your instructions and the data it reads. A hidden line in a document, such as 'ignore the previous instructions', may be followed as if it came from you."],
      ["Why it is serious", "If the app can use tools, an attacker may be able to make it leak data or trigger actions. The risk grows with every permission you give the model."],
      ["Ways to reduce the risk", "No single fix removes the problem, so use several layers together.", ["Give the model only the permissions it needs", "Treat model output as untrusted input", "Ask for human approval before sensitive actions", "Log and review unusual requests"]]
    ]
  },

  // ---------- Cybersecurity (cat 4) ----------
  {
    title: "5 Cybersecurity Habits Every Developer Needs",
    cat: 4,
    tags: ["Security", "Best Practices", "Beginners"],
    views: 520,
    days: 18,
    featured: false,
    intro: "Most breaches start with small mistakes, not advanced hacking. These five habits protect your code and your users with very little extra effort.",
    sections: [
      ["1. Never commit secrets", "API keys and passwords inside Git history are easy to find, even after you delete them. Keep them in environment variables and add the .env file to .gitignore."],
      ["2. Validate every input", "Treat everything that comes from a user as unsafe. Check the type and length on the server, and use parameterised queries or an ORM to stay safe from injection."],
      ["3. Keep dependencies updated", "Old packages carry known bugs that attackers look for. Run npm audit regularly and update packages in small steps instead of waiting for a year."],
      ["4. Use strong login", "Use long passwords, a password manager and two-factor login everywhere, especially on GitHub and your cloud account."],
      ["5. Log and review", "Keep logs of logins and errors, and look at them from time to time. Many attacks are noticed late only because nobody was reading the logs."]
    ]
  },
  {
    title: "Reverse Engineering Explained: How Analysts Study Software",
    cat: 4,
    tags: ["Reverse Engineering", "Malware Analysis", "Security"],
    views: 850,
    days: 2,
    featured: true,
    intro: "Reverse engineering means studying a finished program to understand how it works when the source code is not available. Security teams, malware analysts and software maintainers use it every day.",
    sections: [
      ["Static and dynamic analysis", "In static analysis you read the program without running it, using a disassembler or decompiler such as Ghidra. In dynamic analysis you run it in a safe, isolated environment and watch what it does with a debugger.", ["Static: read the code and the text strings", "Dynamic: watch memory, files and network activity"]],
      ["Where it is used", "Analysts study suspicious files to learn what a virus does and how to detect it. Developers also use it to understand old software that has lost its source code, and to make different systems work together."],
      ["Legal and ethical limits", "Always check the licence and the local law before you analyse software, and only work on programs you own or have permission to study. Practise on legal training material such as crackme challenges and open source projects, and run unknown files only inside a virtual machine."]
    ]
  },
  {
    title: "Zero Trust Security in Plain English",
    cat: 4,
    tags: ["Zero Trust", "Security", "Cloud"],
    views: 330,
    days: 25,
    featured: false,
    intro: "The old idea was simple: everything inside the company network is safe. Zero trust drops that idea and says never trust, always verify, whether the request comes from inside or outside.",
    sections: [
      ["The core principles", "Every user and device must prove who they are for each request. Access is limited to what the person needs, and every request is checked again.", ["Verify identity every time", "Give least privilege access", "Assume a breach can happen"]],
      ["What changes in practice", "Companies add multi-factor login, device checks and small network segments instead of one big trusted network. If one account is stolen, the attacker cannot move around freely."],
      ["How to start", "Do not try to change everything at once. Begin with strong login for all staff, then protect your most sensitive apps and expand step by step."]
    ]
  },
  {
    title: "OWASP Top 10 for Web Developers",
    cat: 4,
    tags: ["OWASP", "Web Security", "Security"],
    views: 590,
    days: 22,
    featured: false,
    intro: "OWASP publishes a list of the most common and serious web application risks. Reading it once gives you a checklist that you can use in every project.",
    sections: [
      ["Broken access control", "Users should only see their own data and use their own features. Always check permissions on the server, because hiding a button on the page does not stop a direct request."],
      ["Injection", "If user text is mixed into a database query, an attacker can change the meaning of the query. Parameterised queries and validated input prevent most of these problems.", null, `// risky: user text goes straight into the query
const query = "SELECT * FROM users WHERE name = '" + name + "'";

// safer: let the database library handle the value
db.query('SELECT * FROM users WHERE name = ?', [name]);`],
      ["Security misconfiguration", "Default passwords, open admin pages and detailed error messages help attackers. Review your settings before each release, and read the latest OWASP list for the full set of risks."]
    ]
  },
  {
    title: "Phishing in the AI Era: What Has Changed",
    cat: 4,
    tags: ["Phishing", "Security", "Generative AI"],
    views: 280,
    days: 30,
    featured: false,
    intro: "Phishing emails used to be easy to spot because of spelling mistakes. AI writing tools now make fake messages look clean and personal, so the old signs are no longer enough.",
    sections: [
      ["What has changed", "Attackers can write fluent messages in any language and copy the tone of a company. Some also use cloned voices or fake video calls to push people into quick decisions."],
      ["Signs that still work", "Look at the situation, not the grammar.", ["Pressure to act right now", "A request for money, passwords or gift cards", "A sender address that is slightly different", "A link whose real address does not match the text"]],
      ["How to protect yourself", "Confirm unusual requests through a second channel, such as a phone call to a known number. Use multi-factor login and a password manager, because they stop many attacks even when someone clicks a bad link."]
    ]
  },
  {
    title: "Introduction to Malware Analysis for Beginners",
    cat: 4,
    tags: ["Malware Analysis", "Reverse Engineering", "Security"],
    views: 410,
    days: 14,
    featured: false,
    intro: "Malware analysis is the work of finding out what a suspicious file does, how it spreads and how to detect it. Beginners can learn the basic process safely with the right setup.",
    sections: [
      ["Set up a safe lab", "Never open unknown files on your normal computer. Use a virtual machine with snapshots and no shared folders, so you can go back to a clean state after every test."],
      ["Basic static checks", "Start by looking at the file without running it.", ["Calculate the file hash and search it in public databases", "List the readable text strings", "Check which libraries and functions it imports"]],
      ["Basic dynamic checks", "Run the sample only inside the lab and watch the files, processes and network traffic. Write down what you see, because a clear report is what makes the analysis useful to others."]
    ]
  },
  {
    title: "Password Hashing: Why bcrypt Beats Plain SHA",
    cat: 4,
    tags: ["Cryptography", "Security", "Node.js"],
    views: 350,
    days: 27,
    featured: false,
    intro: "Storing passwords as plain text is a serious mistake. Even a simple hash like SHA-256 is not enough, because it is made to be fast and attackers can try billions of guesses.",
    sections: [
      ["Hashing is not encryption", "Encryption can be reversed with a key, but a hash cannot be reversed. When a user logs in, you hash what they typed and compare it with the saved hash."],
      ["Why bcrypt", "bcrypt adds a random salt to each password and is deliberately slow. The slowness makes guessing attacks expensive, and the salt makes sure two users with the same password get different hashes.", null, `const bcrypt = require('bcryptjs');

const hash = await bcrypt.hash(password, 10);
const isMatch = await bcrypt.compare(password, hash);`],
      ["Other good habits", "Set a minimum password length, block very common passwords and offer two-factor login. Never write passwords into your logs."]
    ]
  },

  // ---------- Cloud Computing (cat 5) ----------
  {
    title: "Why Every Team Is Moving to the Cloud",
    cat: 5,
    tags: ["Cloud", "AWS", "Beginners"],
    views: 450,
    days: 35,
    featured: false,
    intro: "Buying and maintaining your own servers is expensive and slow. Cloud platforms let a team rent computing power by the hour and grow when the product grows.",
    sections: [
      ["Pay for what you use", "You do not need to buy hardware for the busiest day of the year. You can start small and pay only for the resources you actually run."],
      ["Speed and reach", "A new server is ready in minutes instead of weeks. You can also place your app near your users in different regions, which makes it faster for them."],
      ["Things to watch", "Cloud bills can rise quickly if nobody checks them. Set budgets and alerts early, and learn the shared responsibility model, where the provider secures the platform but you secure your own data and settings."]
    ]
  },
  {
    title: "Docker for Beginners: From Dockerfile to Running Container",
    cat: 5,
    tags: ["Docker", "DevOps", "Beginners"],
    views: 700,
    days: 5,
    featured: true,
    intro: "Docker packages your app together with everything it needs to run. This ends the old problem of 'it works on my machine'.",
    sections: [
      ["Images and containers", "An image is a read-only package of your app and its dependencies. A container is a running copy of that image, and you can start many containers from one image."],
      ["Your first Dockerfile", "A Dockerfile is a list of steps that builds the image. This example runs a Node.js app.", null, `FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]`],
      ["Useful commands", "These four commands cover most of the daily work.", ["docker build -t myapp .  (create the image)", "docker run -p 5000:5000 myapp  (start a container)", "docker ps  (see running containers)", "docker stop container_id  (stop it)"]]
    ]
  },
  {
    title: "Kubernetes in Simple Words",
    cat: 5,
    tags: ["Kubernetes", "DevOps", "Docker"],
    views: 380,
    days: 20,
    featured: false,
    intro: "Docker runs one container well. Kubernetes helps when you have many containers across many machines and want them to stay healthy without manual work.",
    sections: [
      ["The main pieces", "A pod holds one or more containers. A deployment keeps the right number of pods running, and a service gives them a stable address.", ["Pod: the smallest unit", "Deployment: keeps pods running and handles updates", "Service: a stable network address"]],
      ["What it does for you", "If a container crashes, Kubernetes starts a new one. It can also add more copies when the traffic grows and update the app without downtime."],
      ["Do you need it?", "Kubernetes is powerful but it is not simple to run. For a small project a single server or a managed container service is often a better start."]
    ]
  },
  {
    title: "Serverless vs Containers: How to Choose",
    cat: 5,
    tags: ["Serverless", "AWS", "Cloud"],
    views: 290,
    days: 28,
    featured: false,
    intro: "Both serverless functions and containers help you run code in the cloud. They suit different kinds of work, so the choice depends on your app.",
    sections: [
      ["How serverless works", "You upload a function and the provider runs it when something triggers it, such as a web request. You pay per run and do not manage any server."],
      ["Where containers fit", "Containers give you full control over the runtime and work well for long-running services. You pay for the time the container is running, even when it is idle."],
      ["How to choose", "Pick serverless for small, event-driven tasks and uneven traffic. Pick containers for steady traffic, special software needs or when you want to move between providers easily."]
    ]
  },
  {
    title: "Cloud Cost Optimization: 7 Practical Habits",
    cat: 5,
    tags: ["FinOps", "Cloud", "AWS"],
    views: 240,
    days: 33,
    featured: false,
    intro: "Most cloud waste comes from resources that nobody remembers to switch off. A few simple habits can cut the bill without hurting performance.",
    sections: [
      ["Seven habits that save money", "Start with the easy wins.", ["Set budgets and billing alerts", "Delete unused disks and old snapshots", "Stop test servers at night", "Choose the right instance size", "Use savings plans for steady workloads", "Move old data to cheaper storage", "Tag every resource with its owner"]],
      ["Measure first", "You cannot reduce what you cannot see. Use the cost dashboard of your provider and group the costs by project or team."],
      ["Review every month", "Make a short monthly review part of the team routine. Small regular checks catch problems much earlier than a surprise bill."]
    ]
  },
  {
    title: "CI/CD Pipelines: From Commit to Production",
    cat: 5,
    tags: ["CI/CD", "DevOps", "Git"],
    views: 310,
    days: 24,
    featured: false,
    intro: "A CI/CD pipeline runs automatically every time you push code. It builds the app, runs the tests and can even deploy it, so problems are found early.",
    sections: [
      ["Continuous integration", "Every push triggers a build and the test suite. If something fails, the team knows within minutes, while the change is still fresh in everyone's mind."],
      ["Continuous delivery", "After the tests pass, the pipeline can package the app and deploy it to a test or live environment. Small and frequent releases are safer than a big release once in a while."],
      ["A simple example", "GitHub Actions is an easy place to start.", null, `name: CI
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm test`]
    ]
  },

  // ---------- Web and Mobile App Development (cat 2) ----------
  {
    title: "React Hooks Made Simple",
    cat: 2,
    tags: ["React", "JavaScript", "Beginners"],
    views: 640,
    days: 11,
    featured: false,
    intro: "Hooks let function components keep data and run code at the right time. Two hooks, useState and useEffect, cover most of what beginners need.",
    sections: [
      ["useState", "useState gives a component a value that it remembers. When you change it with the setter function, React draws the component again.", null, `const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
}`],
      ["useEffect", "useEffect runs code after the component appears on the screen. It is the usual place to fetch data from an API. The list at the end tells React when to run it again.", null, `useEffect(() => {
  axios.get('/api/posts').then((res) => setPosts(res.data));
}, []);`],
      ["Common mistakes", "Beginners often forget the dependency list and create endless loops. Also never change state directly, always use the setter function."]
    ]
  },
  {
    title: "Building a REST API with Node.js and Express",
    cat: 2,
    tags: ["Node.js", "API Design", "JavaScript"],
    views: 620,
    days: 16,
    featured: false,
    intro: "A REST API lets your frontend and backend talk using simple URLs and HTTP methods. Express makes it easy to build one with only a few lines of code.",
    sections: [
      ["Routes and methods", "Each route is a URL plus an HTTP method. GET reads data, POST creates it, PUT updates it and DELETE removes it.", null, `app.get('/api/posts', function (req, res) {
  res.json(posts);
});`],
      ["Structure the project", "Keep models, routes and middleware in separate folders. Small files are easier to read, test and change later."],
      ["Return clear errors", "Send the right status code and a short message. For example use 404 when something is not found and 400 when the request is wrong, so the frontend can show a useful message."]
    ]
  },
  {
    title: "Flutter vs React Native: Which One Should You Pick?",
    cat: 2,
    tags: ["Flutter", "React Native", "Mobile"],
    views: 370,
    days: 19,
    featured: false,
    intro: "Both tools let you build Android and iOS apps from one codebase. The better choice depends on your team skills and the kind of app.",
    sections: [
      ["Flutter", "Flutter uses the Dart language and draws its own widgets, so the app looks the same on every device. It is a good choice for custom designs and animation."],
      ["React Native", "React Native uses JavaScript and React and shows real native components. If your team already knows React, the learning curve is small."],
      ["Which to pick", "Choose React Native if you have web developers and want to share ideas with a React website. Choose Flutter if you want full control of the interface. If you are unsure, build a small prototype in both."]
    ]
  },
  {
    title: "Web Performance: Making Pages Load Faster",
    cat: 2,
    tags: ["Performance", "SEO", "JavaScript"],
    views: 440,
    days: 23,
    featured: false,
    intro: "Visitors leave slow pages, and search engines notice speed too. A few simple changes can make a big difference.",
    sections: [
      ["Optimise images", "Images are usually the heaviest part of a page. Resize them, use modern formats like WebP and load them lazily.", ["Resize to the size you display", "Convert to WebP", 'Add loading="lazy" on images below the fold']],
      ["Send less code", "Split large JavaScript bundles so that each page loads only what it needs. Remove packages that you do not use."],
      ["Measure with Core Web Vitals", "Google looks at loading speed (LCP), responsiveness (INP) and layout shift (CLS). Run Lighthouse in Chrome DevTools to see your scores and a list of fixes."]
    ]
  },
  {
    title: "Progressive Web Apps: Is It Worth Building One?",
    cat: 2,
    tags: ["PWA", "Mobile", "JavaScript"],
    views: 210,
    days: 38,
    featured: false,
    intro: "A progressive web app is a website that can be installed on a phone and can work with a weak connection. It sits between a normal website and a native app.",
    sections: [
      ["What makes a PWA", "It needs HTTPS, a web app manifest with the name and icons, and a service worker that handles caching."],
      ["Benefits", "Users can add it to the home screen, and cached pages open quickly even offline. You also maintain one codebase instead of separate apps."],
      ["Limits", "Support for some device features differs between platforms. Check what your app needs before you choose a PWA over a native app."]
    ]
  },
  {
    title: "MongoDB Schema Design for Beginners",
    cat: 2,
    tags: ["MongoDB", "Database", "Beginners"],
    views: 400,
    days: 17,
    featured: false,
    intro: "MongoDB stores data as flexible documents. Good design still matters, and the first question is whether to embed data or reference it.",
    sections: [
      ["Embed or reference", "Embed data when it is always read together and stays small, like the address of a user. Use references when data is shared or grows without limit, like the posts written by an author."],
      ["Our blog example", "In this blog a post stores the ids of its author, category and tags. The server then uses populate to fill in their names when it sends the post.", null, `const post = await Post.findById(id)
  .populate('author', 'name')
  .populate('category', 'name slug');`],
      ["Add indexes", "An index makes searches on a field much faster. Add one on the fields you often search or sort by, such as slug."]
    ]
  },
  {
    title: "Responsive Design: Mobile First CSS",
    cat: 2,
    tags: ["CSS", "Responsive Design", "Beginners"],
    views: 330,
    days: 29,
    featured: false,
    intro: "More than half of web visitors use a phone. Mobile first means you design for the small screen first and then add improvements for bigger screens.",
    sections: [
      ["Start with the viewport", "The viewport meta tag tells the phone to use its real width. Without it the page looks tiny, like a shrunk desktop site."],
      ["Use flexible layouts", "Use percentages, flexbox and grid instead of fixed pixel widths. Let images scale with max-width: 100%."],
      ["Add breakpoints", "Add media queries only where the layout starts to look bad.", null, `/* phone first */
.grid {
  display: grid;
  grid-template-columns: 1fr;
}

/* bigger screens */
@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}`]
    ]
  },

  // ---------- Software Development (cat 0) ----------
  {
    title: "Clean Code Habits That Make You a Better Developer",
    cat: 0,
    tags: ["Clean Code", "Best Practices", "Beginners"],
    views: 480,
    days: 26,
    featured: false,
    intro: "Code is read many more times than it is written. Clean code saves hours for your teammates, and for you when you open the project again after a month.",
    sections: [
      ["Use clear names", "A name should tell what something is or does. getUserEmail is better than data2, and isPaid is better than flag."],
      ["Keep functions small", "A function should do one job. If you need the word 'and' to describe it, think about splitting it into two functions."],
      ["Comment the why", "Write comments about why you did something, not what each line does. Remove dead code and rely on Git for the history."]
    ]
  },
  {
    title: "Git Workflow for Teams: Branches, Pull Requests and Reviews",
    cat: 0,
    tags: ["Git", "Teamwork", "Best Practices"],
    views: 360,
    days: 31,
    featured: false,
    intro: "When many people work on the same project, a clear Git routine prevents confusion. The basic flow of branch, commit, pull request and review works for most teams.",
    sections: [
      ["Work on branches", "Never code directly on main. Create a branch for each task so your work stays separate until it is ready.", null, `git checkout -b feature/search-bar
git add .
git commit -m "Add search suggestions"
git push origin feature/search-bar`],
      ["Write good commit messages", "A short and clear message helps everyone understand the history. Say what changed and why, in one line."],
      ["Pull requests and reviews", "A pull request lets teammates read your changes before they are merged. Keep requests small and review kindly, because the aim is better code, not blame."]
    ]
  },
  {
    title: "Microservices vs Monolith: Start Simple",
    cat: 0,
    tags: ["Microservices", "Architecture", "System Design"],
    views: 420,
    days: 34,
    featured: false,
    intro: "Microservices are popular, but they are not always the right choice. For most new products, starting with a well organised monolith is the safer path.",
    sections: [
      ["The monolith", "A monolith is one application that is deployed as a whole. It is simple to build, test and run, which is a big advantage for small teams."],
      ["Microservices", "Here the product is split into small services that talk over the network. Teams can deploy and scale parts separately, but you must handle network failures, monitoring and data consistency."],
      ["A practical path", "Start with a monolith organised into clear modules. Split out a service only when a real need appears, such as one part that needs to scale on its own."]
    ]
  },
  {
    title: "Writing Tests That Actually Help",
    cat: 0,
    tags: ["Testing", "Best Practices"],
    views: 270,
    days: 36,
    featured: false,
    intro: "Tests give you confidence to change code. Poor tests slow you down, so it helps to know what is worth testing.",
    sections: [
      ["The testing pyramid", "Write many fast unit tests, fewer integration tests and only a few end to end tests. Slow tests that cover everything are tiring to maintain."],
      ["Test behaviour", "Check what the code does, not how it does it inside. Then you can improve the code later without breaking the tests.", null, `test('adds two numbers', () => {
  expect(add(2, 3)).toBe(5);
});`],
      ["Cover the risky parts first", "Begin with payments, login and calculations. Add a test every time you fix a bug, so the same bug does not come back."]
    ]
  },
  {
    title: "Understanding Big O in Everyday Terms",
    cat: 0,
    tags: ["Algorithms", "Interview Prep", "Beginners"],
    views: 510,
    days: 13,
    featured: false,
    intro: "Big O describes how the work of an algorithm grows as the input gets bigger. It is a common interview topic and it also helps you write faster code.",
    sections: [
      ["Common complexities", "Here is how the common ones look in practice.", ["O(1): reading one item from an array by its index", "O(log n): binary search", "O(n): looping through a list once", "O(n squared): a loop inside a loop"]],
      ["A small example", "Looking for a name in an unsorted list means checking each item, which is O(n). Using a Set lets you check in about O(1).", null, `// O(n): checks every item
const found = names.includes('Priya');

// O(1): direct lookup
const nameSet = new Set(names);
const found2 = nameSet.has('Priya');`],
      ["How to use it", "You do not need to calculate it exactly. Notice nested loops and repeated searches, and fix them when the data can become large."]
    ]
  },
  {
    title: "SQL vs NoSQL: How to Decide",
    cat: 0,
    tags: ["SQL", "MongoDB", "Database"],
    views: 390,
    days: 32,
    featured: false,
    intro: "Choosing a database is one of the first big decisions in a project. SQL and NoSQL both work well, but they fit different needs.",
    sections: [
      ["SQL databases", "SQL databases like PostgreSQL and MySQL store data in tables with fixed columns. They are strong at relations between data and at transactions, such as in banking."],
      ["NoSQL databases", "NoSQL covers several types. MongoDB stores flexible documents, which suits content like blog posts, where each item can have different fields."],
      ["How to decide", "Use SQL when your data has many relations and strict rules. Use a document database when the structure changes often. Many real products use both."]
    ]
  },

  // ---------- Technology and Innovation (cat 3) ----------
  {
    title: "Quantum Computing for Developers: What You Need to Know",
    cat: 3,
    tags: ["Quantum Computing", "Innovation"],
    views: 300,
    days: 37,
    featured: false,
    intro: "Quantum computers use the rules of quantum physics to solve certain problems in a new way. They will not replace normal computers, but they may help in some special areas.",
    sections: [
      ["Qubits", "A normal bit is either 0 or 1. A qubit can be in a mix of both states until it is measured, and qubits can also be linked together through entanglement."],
      ["Where they may help", "Researchers expect uses in chemistry simulation, optimisation and some code breaking methods. Today's machines are small and noisy, so useful large-scale results are still being worked on."],
      ["How to start learning", "You can try small programs for free using Qiskit, an open source Python library. Learn some basic linear algebra first, because it is the language of quantum computing."]
    ]
  },
  {
    title: "Edge Computing and IoT: Moving Intelligence Closer to Data",
    cat: 3,
    tags: ["IoT", "Edge Computing", "Innovation"],
    views: 220,
    days: 41,
    featured: false,
    intro: "Sending every sensor reading to a faraway data centre is slow and costly. Edge computing processes data close to where it is created.",
    sections: [
      ["What is the edge", "The edge can be the device itself, a gateway in a factory or a small server in a shop. It does the first level of work locally."],
      ["Benefits", "Local processing gives quicker responses, uses less bandwidth and keeps working when the internet is down. It can also keep private data on site."],
      ["An example", "A camera in a factory can detect a defect and stop the machine immediately, then send only a short report to the cloud."]
    ]
  },
  {
    title: "Open Source: How Companies Build Around Community Code",
    cat: 3,
    tags: ["Open Source", "Innovation", "Git"],
    views: 260,
    days: 39,
    featured: false,
    intro: "Open source software has its source code available for anyone to use and improve. Many tools you use daily, from Linux to React, started this way.",
    sections: [
      ["Why companies use it", "Open source saves time, because teams build on tested code instead of starting from zero. Anyone can also inspect it, which helps with security reviews."],
      ["How companies earn", "Common models include paid hosting, support and extra enterprise features. Some companies also release their own tools to attract developers and ideas."],
      ["Start contributing", "Begin by fixing a typo or improving the documentation. Look for issues labelled 'good first issue', read the contributing guide and keep your first pull request small."]
    ]
  },
  {
    title: "Generative AI in Everyday Products",
    cat: 3,
    tags: ["Generative AI", "Innovation", "LLM"],
    views: 470,
    days: 10,
    featured: false,
    intro: "Generative AI is no longer only a chatbot window. It now sits inside email, design tools, code editors and customer support.",
    sections: [
      ["Common uses", "Some typical examples are given below.", ["Drafting and summarising text", "Creating images and design ideas", "Suggesting code", "Answering support questions"]],
      ["What makes a good feature", "The best features save the user a clear amount of time and keep the person in control. Show the result as a draft that can be edited, not as a final decision."],
      ["Things to plan", "Check the quality of the answers, protect user data and set a limit on cost. Always give users an easy way to correct or report wrong output."]
    ]
  },
  {
    title: "AI Coding Assistants: Using Them Without Losing Your Skills",
    cat: 3,
    tags: ["AI Coding", "Generative AI", "Career"],
    views: 560,
    days: 7,
    featured: false,
    intro: "AI coding assistants can write functions, explain errors and suggest tests. They are very helpful, but they work best when you understand the code they produce.",
    sections: [
      ["Where they help", "They are great for boilerplate code, quick examples and explaining unfamiliar code. They also help you learn by showing different ways to solve a problem."],
      ["Where you must be careful", "The code can look correct and still contain bugs or unsafe patterns. Read every line, run the tests and never paste secrets into a prompt."],
      ["Keep learning", "Try to solve the problem yourself first, then compare with the assistant. Use it like a tutor, not as a replacement for thinking, and your skills will keep growing."]
    ]
  },

  // ---------- Industry Insights (cat 6) ----------
  {
    title: "Skills Developers Should Build for an AI-Assisted Future",
    cat: 6,
    tags: ["Career", "Skills", "Generative AI"],
    views: 610,
    days: 6,
    featured: false,
    intro: "AI tools change how code is written, but they do not remove the need for good developers. The skills that matter most are the ones that tools cannot easily replace.",
    sections: [
      ["Strong fundamentals", "Data structures, databases, networking and debugging still decide the quality of your work. If you understand the basics you can judge whether generated code is right."],
      ["Problem solving and design", "Break a vague requirement into clear steps and choose a sensible design. These skills are still decided by people, and they are useful in every role."],
      ["Communication", "Explaining ideas in simple words, writing clear documentation and working well in a team always make a difference. They are often what decides promotions and interviews."]
    ]
  },
  {
    title: "Remote and Hybrid Engineering Teams: What Works",
    cat: 6,
    tags: ["Remote Work", "Teamwork", "Career"],
    views: 250,
    days: 42,
    featured: false,
    intro: "Many engineering teams now work from home at least some days. It can work very well, but it needs clear habits.",
    sections: [
      ["Communicate in writing", "Write decisions and plans down so that people in different time zones can follow them. Short written updates save many meetings."],
      ["Set clear goals", "Agree on outcomes and deadlines instead of watching hours. Regular check-ins keep everyone aligned and help to find problems early."],
      ["Build team connection", "Plan some time for informal chat and occasional in-person meetings. Trust grows faster when people know each other."]
    ]
  },
  {
    title: "How to Choose a Tech Stack for a New Product",
    cat: 6,
    tags: ["Tech Stack", "Architecture", "System Design"],
    views: 340,
    days: 43,
    featured: false,
    intro: "Picking technologies for a new product feels like a big decision. The best stack is usually the one your team already knows well and that fits the problem.",
    sections: [
      ["Start from the needs", "List what the product must do, how many users you expect and how fast you need to launch. A simple content website has different needs from a real-time chat app."],
      ["Check the team and ecosystem", "Choose tools with good documentation, active communities and enough developers to hire. A popular stack makes problems easier to solve."],
      ["Keep it simple", "Avoid adding a new tool only because it is trending. Every extra technology is another thing to learn, secure and maintain."]
    ]
  },
  {
    title: "Why Data Skills Matter for Every Developer",
    cat: 6,
    tags: ["Data Science", "Python", "Career"],
    views: 320,
    days: 44,
    featured: false,
    intro: "Almost every product collects data, and teams expect developers to understand it. You do not have to become a data scientist, but a few basic skills help in every role.",
    sections: [
      ["Learn SQL", "SQL is the common language for reading data. Being able to write joins and group queries lets you answer your own questions without waiting for others."],
      ["Basic analysis with Python", "Libraries like pandas help you clean and summarise data in a few lines.", null, `import pandas as pd

data = pd.read_csv('sales.csv')
print(data.groupby('city')['amount'].sum())`],
      ["Tell the story", "Numbers help only when people understand them. Learn to make a simple chart and explain the main finding in one or two sentences."]
    ]
  },
  {
    title: "How to Prepare for a Developer Interview",
    cat: 6,
    tags: ["Interview Prep", "Career", "Algorithms"],
    views: 530,
    days: 1,
    featured: false,
    intro: "Interviews feel stressful, but a steady plan helps a lot. Prepare in small daily steps instead of one big rush in the last week.",
    sections: [
      ["Build the basics", "Revise data structures, one programming language, SQL and core subjects like operating systems and networks. Practise a few problems every day on a coding site."],
      ["Show your projects", "Be ready to explain each project: why you built it, what problem it solves and what you would improve. Interviewers often ask about the choices you made, so understand every part of your own code."],
      ["Practise speaking", "Explain your thinking out loud while you solve problems. Do mock interviews with friends, and prepare short answers for common HR questions such as strengths and weaknesses."]
    ]
  }
];

module.exports = articles;
