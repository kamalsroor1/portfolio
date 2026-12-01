export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: 'backend' | 'architecture' | 'devops' | 'ai';
  publishDate: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
  };
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'transition-laravel-to-python-ai',
    title: "From Laravel to Python and AI: why I'm switching focus",
    summary: "After years of building Laravel APIs, I'm moving to Python, FastAPI and AI agents. Here is why, what I expect to be hard, and what advice I need.",
    category: 'ai',
    publishDate: 'July 08, 2026',
    readTime: '3 min read',
    author: {
      name: 'Kamal Sroor',
      avatar: '/images/avatar.jpg'
    },
    content: `
I'm moving my main focus from Laravel to Python. The goal is AI engineering and agentic workflows.

I've spent years in PHP and Laravel, building APIs and designing systems that hold up under load. I'm not throwing that away. I'm taking it with me.

Python is where most AI work happens today, but a working model is the easy part of an AI application. The hard part is the backend thinking around it: scale, performance, how the data is laid out. That is what I already do, so the plan is to combine it with Python's AI tooling.

I'll write about it as I go:
* The problems I hit while moving from Laravel to FastAPI, Django and Python in general.
* Practices that work in AI engineering.
* Real code and small projects where I try LLMs and agents.

I'd like advice before I go further:
1. For agents and LLMs, should I start with LangChain or LlamaIndex, or learn the native APIs and build RAG from scratch first?
2. What trap did you fall into when you started with AI, and wish someone had warned you about?

If you've made this move yourself, I'd like to hear what you would do differently.
    `
  },
  {
    slug: 'ai-workflow-automation',
    title: 'Using AI beyond autocomplete in my dev workflow',
    summary: 'How I use AI on a NestJS project for planning, CRUD generation, pull-request review and documentation that updates itself.',
    category: 'ai',
    publishDate: 'July 15, 2026',
    readTime: '3 min read',
    author: {
      name: 'Kamal Sroor',
      avatar: '/images/avatar.jpg'
    },
    content: `
On a recent NestJS project, the biggest change for me was not the code. It was how I build around it. Three uses of AI made the difference.

### A CRUD generator inside the project

I built a generator into the system that creates a new CRUD module in minutes. Every module after the first one starts from it, so that time adds up.

### Planning before coding

Before I write any code, I use AI to break the project into tasks and sketch a roadmap. I get a clear plan, and I make fewer decisions halfway through the build.

### Documentation and PR reviews

This is the most useful of the three. On every pull request, the AI:
* reviews the changes,
* records them in doc and history files,
* writes or updates the documentation.

The result is a \`docs/\` directory that explains every feature in the system and stays current without anyone editing it by hand.

Documentation was always the task nobody wanted. Are you automating it too?
    `
  },
  {
    slug: 'live-tracking-system-design',
    title: 'Live driver tracking: system design with Redis Geo',
    summary: 'How I would design live driver tracking for a delivery app: Redis Geo for locations, WebSockets for customers, batched writes to MySQL.',
    category: 'architecture',
    publishDate: 'July 18, 2026',
    readTime: '5 min read',
    author: {
      name: 'Kamal Sroor',
      avatar: '/images/avatar.jpg'
    },
    content: `
A delivery app like Talabat or Uber needs live driver tracking, and the obvious way to build it can take your server down. This is the design I would use in Laravel.

The obvious way is to let the mobile app write each driver's location to the database every second. Take 5,000 active drivers sending one request per second. That is 5,000 writes per second to your database. A standard MySQL setup won't cope, latency climbs, and customers watch the driver stutter across the map.

### Put locations in Redis Geo

Skip MySQL for live positions. Receive the latitude and longitude and write them to Redis with commands like \`GEOADD\`. Redis runs in memory, so it can take thousands of updates per second without trouble.

### Push updates to the customer with WebSockets

Don't make the customer's app poll for the driver's position. Use WebSockets, with Laravel Reverb or Pusher. When Redis is updated, the backend broadcasts an event to the channel of the one customer waiting for that driver. The movement shows up on their screen within a fraction of a second.

### Keep trip history, but write it in batches

You still want the trip history in MySQL. Buffer the coordinates in cache and write them in one batch insert every minute, or when the trip ends. That turns 60 writes per minute into one.

### Smooth out map jumps on the client

If a driver loses signal and reconnects, the marker jumps across the map. The fix is on the client: interpolate between the old and new coordinates so the vehicle glides to its new position instead of teleporting.

### Send fewer updates

Don't send a location while the driver is idle. Add a distance threshold on the client, somewhere around 10 to 15 meters, and only update the server once the driver has moved that far. It cuts network traffic and saves battery.

A system that works on your laptop is the easy part. The design above is about keeping it working under load.
    `
  },
  {
    slug: 'last-seen-system-design',
    title: 'Designing a Last Seen system for millions of users',
    summary: 'How to build Last Seen and online status without overloading the database: Redis TTL keys, batched writes and a cache-first read path.',
    category: 'architecture',
    publishDate: 'July 20, 2026',
    readTime: '5 min read',
    author: {
      name: 'Kamal Sroor',
      avatar: '/images/avatar.jpg'
    },
    content: `
If you are building a chat app for millions of users, like WhatsApp or Telegram, "Last Seen" is a good test of how you handle writes. Here is how I would build it.

### Don't write every activity to the database

With 10 million active users, writing each presence update straight to the database creates a write bottleneck that can bring the system down. Writes are expensive, so cut them wherever you can.

### Keep live presence in Redis

Split the problem into two layers: real-time presence and historical storage. Store the online status in Redis with a TTL of, say, 120 seconds, using a command like \`SETEX\`. While the user is active, renew the key. When they close the app, the key expires by itself.

### Write the database timestamp on a delay

For the historical "Last Seen" timestamp, update the database in batches rather than in real time. For example, only write if the stored timestamp is more than 5 minutes old: \`WHERE last_seen < NOW() - 5 MIN\`. That cuts database write load by up to 80%. In the example from my original post, it took the load from 160,000 writes per second down to 30,000.

### Read from Redis first

When you show a user's status to someone else, check Redis first. If the key exists, show "Online now". If not, read the timestamp from the database and show "Last seen X minutes ago". This saves a very large number of database reads.

### Batch the remaining writes

Don't run one update query per user. Collect presence updates in a background queue and run one bulk update about once a minute. The database gets room to breathe.

### Respect the privacy setting

If a user turns off "show last seen", don't track them at all. Also cache the database results for a minute, so opening the same profile several times in a row doesn't hit the database each time.
    `
  },
  {
    slug: 'database-normalization-tradeoffs',
    title: 'Database normalization: when to break the rules',
    summary: 'When denormalizing is the right call: a 4-JOIN SQL example, the cases where it pays off, what it costs, and caching or views as alternatives.',
    category: 'backend',
    publishDate: 'July 22, 2026',
    readTime: '4 min read',
    author: {
      name: 'Kamal Sroor',
      avatar: '/images/avatar.jpg'
    },
    content: `
We're taught never to repeat data. That is sound advice in theory, but real performance requirements sometimes push you to denormalize anyway.

### Clean schema or fast queries

Say you want a user's country. In a strict third-normal-form (3NF) schema, you walk a long chain: \`User -> Address -> City -> Province -> Country\`. The query looks like this:

\`\`\`sql
SELECT users.name, countries.name
FROM users
JOIN addresses ON users.id = addresses.user_id
JOIN cities ON addresses.city_id = cities.id
JOIN provinces ON cities.province_id = provinces.id
JOIN countries ON provinces.country_id = countries.id
WHERE users.id = 12345;
\`\`\`

That is 4 JOINs for one piece of information. With millions of concurrent requests, this query becomes a bottleneck.

The denormalized version adds \`country_id\` directly to the \`users\` table:

\`\`\`sql
SELECT users.name, countries.name
FROM users
JOIN countries ON users.country_id = countries.id
WHERE users.id = 12345;
\`\`\`

Now it is a single JOIN, and the response is much faster.

---

### When I denormalize

Only in specific cases:
* **Read-heavy applications**, such as social media, where reading far outnumbers writing.
* **Data that rarely changes**, such as country names or currency codes.
* **Reporting**, where you store pre-calculated totals so you can show them instantly instead of recalculating each time.

---

### What it costs

* **Updates get harder.** If a country name changes, you have to update it in every affected user row, not in one table.
* **You store more.** Repeated data takes more disk. That is usually minor next to the speed gain.
* **Data can drift.** The code has to be careful, or you end up with a user whose city is Cairo and whose country is France.

---

### If you don't want to change the schema

* **Caching with Redis:** keep the query result in memory and serve it from there.
* **Materialized views:** separate tables that refresh themselves with the pre-joined results.

My rule: normalize the schema by default, and denormalize where the read patterns justify the cost.
    `
  },
  {
    slug: 'rector-laravel-static-refactoring',
    title: 'Rector for Laravel: automate refactors and upgrades',
    summary: 'How Rector and rector-laravel rewrite old Laravel code for you: old helpers, class-name resolution and validation rules, plus framework upgrades.',
    category: 'backend',
    publishDate: 'July 25, 2026',
    readTime: '4 min read',
    author: {
      name: 'Kamal Sroor',
      avatar: '/images/avatar.jpg'
    },
    content: `
If you work in Laravel, you have probably asked how to clean up a codebase without breaking it, or how long the next framework upgrade will take. Rector helps with both.

Rector does **static refactoring** on PHP. You give it rules, and it walks the whole codebase and rewrites matching code. It is not a Find and Replace, because it understands PHP syntax. The \`rector-laravel\` package adds rules that know Laravel's conventions.

Here are three examples.

#### Replace old helpers

* **Before:** \`return \\Redirect::home();\`
* **After:** \`return redirect()->home();\`

#### Use class names instead of strings

This lets your IDE autocomplete.

* **Before:**
\`\`\`php
$service = app('some_service');
\`\`\`
* **After:**
\`\`\`php
$service = app(SomeService::class);
\`\`\`

#### Convert validation rules to arrays

* **Before:**
\`\`\`php
$request->validate([
 'name' => 'required|max:255',
]);
\`\`\`
* **After:**
\`\`\`php
$request->validate([
 'name' => ['required', 'max:255'],
]);
\`\`\`

### Why I use it

* **Time.** It can refactor hundreds of files in minutes, instead of you editing them by hand.
* **Upgrades.** Moving from Laravel 9 to 10? Rector rewrites deprecated syntax for you.
* **Consistency.** The whole team's code follows the same conventions.
    `
  },
  {
    slug: '20-steps-to-a-stronger-engineer', // was winged-dragon-software-engineer-20-steps (301 in public/.htaccess)
    title: '20 steps to becoming a stronger software engineer',
    summary: 'My 20-step roadmap for software engineers: computer and OS basics, databases, OOP, design patterns, architecture, CI/CD, Git and using AI well.',
    category: 'architecture',
    publishDate: 'July 28, 2026',
    readTime: '6 min read',
    author: {
      name: 'Kamal Sroor',
      avatar: '/images/avatar.jpg'
    },
    content: `
In Arabic, people sometimes call an engineer they swear by a "winged dragon". This is my list of 20 things I think that kind of engineer has learned, in five groups.

### The foundation

These underlie everything else you build.
* **Computer architecture:** how a computer processes instructions, so you don't write code that wastes resources.
* **Operating systems:** how the OS manages memory, processes and threads.
* **Networking:** protocols, latency and routing, so you know what happens when systems talk to each other.

### The toolkit

What you use every day.
* **One language, learned deeply:** so you can turn an idea into code quickly.
* **OOP:** organizing code so it stays readable.
* **Data structures:** picking the right one for the problem.
* **Algorithms:** writing solutions that are fast and cheap to run.
* **Problem solving:** thinking through a problem instead of changing code until it works.
* **Databases:** storing and querying data cleanly and securely.

### Working on real systems

* **A framework:** learn one ecosystem well, so you ship faster.
* **Testing:** unit and integration tests, so you can trust your releases.
* **A full project from scratch:** it ties the earlier steps together, even a small one.

### Designing systems

This is where you move from writing code to designing it.
* **Design patterns:** standard solutions to problems that keep coming back.
* **Design principles:** SOLID, for flexible and maintainable code.
* **Software architecture:** structuring a large codebase so concerns stay separate.
* **UML diagrams:** sketching the design before you write code.

### Working in a team

* **CI/CD basics:** automate testing and deployment.
* **Version control with Git:** collaborate without overwriting each other's work.
* **Communication:** explaining your ideas clearly to colleagues and stakeholders, technical or not.
* **AI tools:** use them as an assistant that speeds you up, not as a crutch that replaces thinking.

Which of these are you working on right now?
    `
  }
];
