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
  /** Set for articles expanded from a LinkedIn post. */
  linkedinUrl?: string;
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
  },
  {
    slug: 'rag-vs-fine-tuning',
    title: 'RAG or fine-tuning? How to choose',
    summary: 'Use RAG when the model lacks facts. Use fine-tuning when it has the facts but answers in the wrong shape. Diagnose first, then pick.',
    category: 'ai',
    publishDate: 'December 02, 2026',
    readTime: '6 min read',
    author: { name: 'Kamal Sroor', avatar: '/images/avatar.jpg' },
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7530933580554899456/',
    content: `
Choose RAG when the problem is missing, stale or private information. Choose fine-tuning when the model has the information but answers in an inconsistent shape, tone or format. They solve different problems, so the first job is to diagnose which one you have.

## Context problem or behavior problem?

Before you pick a tool, ask one question: what exactly is wrong with the answers?

A **context problem** means the model does not have the facts. The data is not in its training set, it changed after training, or it belongs to your company. The model will guess or refuse. More prompting will not help, because the knowledge is not there.

A **behavior problem** means the facts are available but the output is wrong in form. It ignores your format, drifts in tone, or follows instructions only some of the time. The knowledge is there. The habit is not.

| Symptom | Likely cause | First tool to try |
|---|---|---|
| Answers are out of date | Context | RAG |
| Model does not know your internal docs | Context | RAG |
| You need to show sources | Context | RAG |
| Output format varies between calls | Behavior | Better prompt, then fine-tuning |
| Tone or style is inconsistent | Behavior | Examples in prompt, then fine-tuning |
| One repeated task must be cheaper and faster | Behavior | Fine-tune a smaller model |

## Why it matters in production

Picking the wrong tool is expensive. Fine-tuning a model to "know" your product documentation bakes facts into weights. Those facts go stale the day the docs change, and you cannot point to a source. Using RAG to fix a formatting problem stuffs more text into the prompt and still gives you loose output.

Neither option guarantees correct answers. A retrieved passage can be wrong or irrelevant. A fine-tuned model can still invent a fact. Privacy needs controls in both cases: access rules on what gets retrieved, and care about what goes into training data.

## How RAG works in a backend

RAG means retrieve first, then generate. At question time you search your own data, put the best passages into the prompt, and ask the model to answer from them. The model weights do not change.

Practical benefits:

- Updating knowledge means updating an index, not retraining.
- You can return the sources next to the answer.
- You can filter by user permissions before the model sees anything.

A minimal version in FastAPI:

\`\`\`python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Ask(BaseModel):
    question: str
    tenant_id: str

@app.post("/ask")
async def ask(body: Ask):
    # 1. retrieve only what this tenant is allowed to see
    chunks = await search_index(body.question, tenant_id=body.tenant_id, limit=5)
    context = "\\n\\n".join(f"[{c.id}] {c.text}" for c in chunks)
    # 2. answer from the retrieved context only
    answer = await llm.complete(
        system="Answer only from the context. If it is missing, say so.",
        user=f"Context:\\n{context}\\n\\nQuestion: {body.question}",
    )
    return {"answer": answer, "sources": [c.id for c in chunks]}
\`\`\`

The permission filter sits in the retrieval call, not in the prompt. That is a backend decision, and it is the one that stops one customer from seeing another customer's documents.

## How fine-tuning fits

Fine-tuning trains the model on examples of the output you want. It helps with a repeated task where you want stable format, tone or instruction following, or where a smaller tuned model can replace a larger one. You still need an eval set to prove it improved anything. It is not a reliable way to store facts.

## You can use both

The two are not rivals. A common setup is RAG for the facts and a tuned or well-prompted model for how those facts are presented. Start with the cheaper one, measure, and add the second only if the numbers say you need it.

## Common mistakes

- Fine-tuning to teach the model your documents.
- Using RAG with poor chunking and then blaming the model.
- Skipping evals, so you cannot tell if a change helped.
- Treating retrieved text as true. Sources can be outdated or wrong.
- Forgetting access control on the index.

## Decision checklist

1. Write down five bad answers you have seen.
2. For each, label it missing context or wrong behavior.
3. If most are context, build RAG first and return sources.
4. If most are behavior, try clearer instructions and examples, then consider fine-tuning.
5. Build a small eval set and compare before and after every change.
6. Add permission checks at retrieval time.

## Key takeaways

- RAG fixes what the model knows at question time. Fine-tuning shapes how it answers.
- Diagnose the failure before choosing the tool.
- Neither one guarantees correctness. Measure with evals.
- Privacy and access control are required in both approaches.
- You can combine them once each has proven its value.

Originally shared as a shorter post on LinkedIn.
    `
  },
  {
    slug: 'idempotent-retries-ai-agents',
    title: 'How do you make API retries safe with idempotency keys?',
    summary: 'Send a unique key with every write, store the first result, and return it on retries. This stops double charges, especially from AI agents.',
    category: 'backend',
    publishDate: 'December 02, 2026',
    readTime: '6 min read',
    author: { name: 'Kamal Sroor', avatar: '/images/avatar.jpg' },
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531704106445545472/',
    content: `
Make the write idempotent. The client sends a unique idempotency key with each write. The server stores the key with the first result, and when the same key comes back it returns that stored result instead of running the action again. This makes retries safe, including retries from AI agents.

## The problem: a timeout does not mean failure

A request times out. Your code retries. But the first call had actually succeeded, and only the response was lost. Now the same action ran twice: two charges, two emails, two orders.

Timeouts only tell you that you did not get an answer. They say nothing about whether the work happened. Networks drop responses, load balancers cut connections, and workers crash after committing. Retrying is the right reaction, but only when the action is safe to repeat.

An action is **idempotent** when sending the same request twice has the same effect as sending it once. \`GET\` and \`PUT\` usually are. \`POST /payments\` is not, unless you make it so.

## Why AI agents make this worse

Agents retry and loop. A tool call fails, the agent tries again, sometimes with slightly different wording. If the tool creates a refund or sends a message, a retry loop can repeat the side effect many times. Idempotency keys turn those retries into harmless no-ops.

## How to implement it

The pattern has four parts.

1. The client generates a unique key per logical operation, such as a UUID, and sends it in an \`Idempotency-Key\` header.
2. The server tries to insert the key into a table with a unique constraint.
3. If the insert succeeds, run the action and store the result against the key.
4. If the key already exists, return the stored result and do not run the action.

Two details matter more than the rest.

**Concurrent requests.** Two requests with the same key can arrive at the same moment. Checking "does the key exist?" and then inserting is a race. Let the database decide: a unique constraint, or a lock, so only one request runs.

**Same key, different parameters.** A key identifies one operation. If the same key shows up with a different amount or recipient, that is a client bug. Reject it with an error. Do not return the old result as if nothing changed.

## A concrete example in FastAPI and PostgreSQL

\`\`\`python
import hashlib, json
from fastapi import FastAPI, Header, HTTPException
from sqlalchemy.exc import IntegrityError

app = FastAPI()

def fingerprint(payload: dict) -> str:
    return hashlib.sha256(json.dumps(payload, sort_keys=True).encode()).hexdigest()

@app.post("/payments")
async def create_payment(payload: dict, idempotency_key: str = Header(...)):
    fp = fingerprint(payload)
    try:
        # unique constraint on key: only one concurrent request wins
        await db.execute(
            "INSERT INTO idempotency_keys (key, fingerprint, status) VALUES (:k, :f, 'pending')",
            {"k": idempotency_key, "f": fp},
        )
    except IntegrityError:
        row = await db.fetch_one("SELECT * FROM idempotency_keys WHERE key = :k", {"k": idempotency_key})
        if row["fingerprint"] != fp:
            raise HTTPException(422, "Key reused with different parameters")
        if row["status"] == "pending":
            raise HTTPException(409, "Request still in progress")
        return row["response"]
    result = await charge_customer(payload)
    await db.execute(
        "UPDATE idempotency_keys SET status = 'done', response = :r WHERE key = :k",
        {"r": json.dumps(result), "k": idempotency_key},
    )
    return result
\`\`\`

The fingerprint catches key reuse with changed parameters. The \`pending\` state handles a second request that arrives while the first is still running. In production, also set an expiry on stored keys and decide what happens if the process crashes between the insert and the update.

## Where to start

Do not make everything idempotent at once. Rank your write actions by the cost of running them twice.

| Action | Cost of a duplicate | Priority |
|---|---|---|
| Charge a card | Money lost, support ticket | First |
| Send a transactional email | Annoyed user | High |
| Create a record with a natural unique field | Constraint already helps | Low |
| Update a status to a fixed value | Same result either way | Low |

## Common mistakes

- Generating a new key on every retry. The key must stay the same for the same operation.
- Check-then-insert without a unique constraint.
- Returning the old result when parameters changed.
- Storing keys forever with no cleanup.
- Making the HTTP layer idempotent but not the downstream call to the payment provider. Pass the key along when the provider supports one.

## Checklist

1. List write actions that cause money or messages.
2. Add an idempotency key column with a unique index.
3. Store a fingerprint of the request body.
4. Handle the in-progress state.
5. Give every agent tool that writes a stable key per intended action.
6. Add an expiry job for old keys.

## Key takeaways

- A timeout does not mean the action failed.
- Idempotency keys make retries safe by returning the first result.
- Let the database enforce uniqueness to survive concurrent requests.
- Reject a reused key with different parameters.
- Agents retry and loop, so tools that write need keys first.

Originally shared as a shorter post on LinkedIn.
    `
  },
  {
    slug: 'ai-evals-before-production',
    title: 'The AI demo passed. What did you actually test?',
    summary: 'A demo shows the happy path. An eval set of real cases, re-run on every change, shows where your AI feature breaks before users do.',
    category: 'ai',
    publishDate: 'December 02, 2026',
    readTime: '6 min read',
    author: { name: 'Kamal Sroor', avatar: '/images/avatar.jpg' },
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7530979687490236416/',
    content: `
A passing demo proves the happy path works once. To know an AI feature is ready, build an eval: a fixed set of real cases that you re-run every time the prompt, model or retrieval changes. The goal is not to prove the system is good. It is to see exactly where it breaks.

## Demo versus production

A demo shows the best case, picked by the person presenting it. Production shows everything else: typos, empty inputs, mixed languages, contradictory documents, users who ask something you never planned for.

Without an eval, every prompt tweak is a guess. You fix one case and silently break three others. You will not notice until a user complains, and by then you cannot tell which change caused it.

## What an eval is

An eval is a list of inputs, each with a way to judge the output. You run the whole list against your system and get a score per case. Because the list is fixed, results are comparable over time. Change the prompt, run again, and see which cases moved.

It does not need to be big. Twenty well-chosen cases beat two thousand random ones. The cases should be:

- **Real.** Taken from actual user questions, tickets or logs.
- **Ugly.** Include missing data, ambiguous requests and inputs in the wrong language.
- **Growing.** Every production failure becomes a new test case.

## Ways to judge an answer

| Method | Good for | Weakness |
|---|---|---|
| Exact or rule check | Classification, extraction, JSON fields | Too strict for free text |
| Contains or regex check | Required facts, forbidden phrases | Misses meaning |
| Human review | Tone, nuance, final sign-off | Slow and costly |
| Model as judge | Scaling review of free text | Needs its own checking |

Use the cheapest method that fits each case. Many cases can be checked with plain code.

## A small eval runner in Python

\`\`\`python
import json
from dataclasses import dataclass

@dataclass
class Case:
    id: str
    input: str
    must_contain: list[str]
    must_not_contain: list[str]

def run_eval(cases: list[Case], answer_fn) -> dict:
    results = []
    for case in cases:
        output = answer_fn(case.input)
        ok = all(s.lower() in output.lower() for s in case.must_contain)
        ok = ok and not any(s.lower() in output.lower() for s in case.must_not_contain)
        results.append({"id": case.id, "passed": ok, "output": output})
    passed = sum(r["passed"] for r in results)
    return {"passed": passed, "total": len(results), "results": results}

if __name__ == "__main__":
    cases = [Case(**c) for c in json.load(open("evals/cases.json"))]
    report = run_eval(cases, answer_fn=my_assistant)
    print(f"{report['passed']}/{report['total']} passed")
    for r in report["results"]:
        if not r["passed"]:
            print("FAILED:", r["id"])
\`\`\`

Run it in CI on every change to a prompt file. Save the report so you can compare two runs.

## What to put in the first set

Start with five to ten cases:

1. The most common question your users ask.
2. A question where the answer is not in your data. The right behavior is to say so.
3. A question with a typo or mixed languages.
4. A request that tries to push the system outside its job.
5. A case that failed in a past demo.

## Common mistakes

- Testing only the cases that worked in the demo.
- Changing the eval set to make a score go up.
- Using one overall score and ignoring which cases changed.
- Running evals by hand once, then never again.
- Judging free text with a model and never checking the judge against human review.

## Why evals also help with cost

Evals are what let you try a smaller model or shorter prompt safely. If the same set passes, you save money. If it does not, you see which cases fail. Without them, cost decisions are blind.

## Checklist

1. Collect ten real inputs, including bad ones.
2. Write the expected behavior for each.
3. Automate the run.
4. Re-run on every prompt, model or retrieval change.
5. Add each production failure as a new case.
6. Track pass rate over time, and read the failures, not just the number.

## Key takeaways

- A demo is not a test.
- An eval is a fixed set of real cases you re-run on every change.
- Small and real beats large and random.
- Every production failure should become a test case.
- Evals make model and prompt changes safe instead of guesses.

Originally shared as a shorter post on LinkedIn.
    `
  },
  {
    slug: 'semantic-caching-llm-tradeoffs',
    title: 'Is semantic caching worth it for LLM apps?',
    summary: 'Semantic caching cuts latency and cost, but it can serve stale answers. Cache stable content, set TTLs, and invalidate on data change.',
    category: 'ai',
    publishDate: 'December 02, 2026',
    readTime: '6 min read',
    author: { name: 'Kamal Sroor', avatar: '/images/avatar.jpg' },
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531342334890856449/',
    content: `
Semantic caching is worth it when your answers come from stable data and users ask similar questions often. It lets you skip the model entirely and return an earlier answer, which saves time and money. The risk is staleness: if the data behind the answer changed, the cache keeps serving the old one.

## What a semantic cache does

A normal cache matches the exact same key. A semantic cache matches by meaning. It turns the question into an embedding, looks for a stored question that is close enough, and returns the stored answer if the match passes a similarity threshold.

So "How do I reset my password?" and "I forgot my password, what now?" can hit the same entry, even though the text differs.

## The trade-off: fast answer, possibly stale data

A cache hit skips the model call. That is good for latency and for cost. It is risky when the source data moved on.

The useful question is not "should we cache?" It is "what can go stale, and how fast?"

| Content type | How often it changes | Caching advice |
|---|---|---|
| Stable FAQ | Rarely | Cache freely, long TTL |
| Product docs updated weekly | Weekly | Cache with a short TTL and invalidate on publish |
| Prices, stock, account data | Constantly | Do not cache the final answer |
| Answers that depend on the user | Per user | Cache only if the key includes user and permissions |

## Two more risks besides staleness

**False matches.** Two questions can look similar and need different answers. "Cancel my order" and "Can I cancel my order?" are close in meaning but one is an action and one is a question. If the similarity threshold is too loose, users get the wrong answer. Tighten the threshold and test it with real pairs.

**Leaking across users.** If the cached answer contains one customer's data and the key ignores who is asking, the next customer can receive it. Scope the cache by tenant and permission, or never cache answers built from private data.

## How to implement it

Three controls do most of the work:

1. **TTL.** Every entry expires. Choose the TTL from how fast the source changes.
2. **Invalidation events.** When a document is edited or deleted, remove cache entries that depended on it.
3. **Scoped keys.** Include tenant, language and prompt version in the cache scope.

A TypeScript sketch:

\`\`\`typescript
type CacheEntry = {
  answer: string;
  embedding: number[];
  sourceIds: string[];
  expiresAt: number;
};

const SIMILARITY_MIN = 0.92;

export async function answerWithCache(
  question: string,
  scope: string, // tenant + language + prompt version
  store: Map<string, CacheEntry[]>,
) {
  const q = await embed(question);
  const now = Date.now();
  for (const entry of store.get(scope) ?? []) {
    if (entry.expiresAt > now && cosine(q, entry.embedding) >= SIMILARITY_MIN) {
      return { answer: entry.answer, cached: true };
    }
  }
  const { answer, sourceIds } = await generateAnswer(question);
  const list = store.get(scope) ?? [];
  list.push({ answer, embedding: q, sourceIds, expiresAt: now + 24 * 3600 * 1000 });
  store.set(scope, list);
  return { answer, cached: false };
}

export function invalidateSource(sourceId: string, store: Map<string, CacheEntry[]>) {
  for (const [scope, list] of store) {
    store.set(scope, list.filter((e) => !e.sourceIds.includes(sourceId)));
  }
}
\`\`\`

Storing \`sourceIds\` with each entry is what makes invalidation possible. In production you would use Redis or a vector store instead of an in-memory map, but the shape is the same.

## Common mistakes

- Setting the similarity threshold by feel, with no test pairs.
- One global cache for all users.
- No TTL, so wrong answers live forever.
- Caching answers to questions about live data.
- Not logging whether a response was a hit, so you cannot measure value.

## How to decide

1. List the question types your system gets.
2. Mark each as stable, slow-changing or live.
3. Cache only the first two.
4. Pick a TTL per type and an invalidation event for each source.
5. Test threshold values with pairs of similar questions that need different answers.
6. Log hit rate and review a sample of hits every week.

## Key takeaways

- Semantic caching trades freshness for speed and cost.
- Decide what may go stale and how quickly before you cache.
- Use TTLs, invalidation events and scoped keys.
- Tune the similarity threshold with real examples.
- Never share cached answers across users who have different permissions.

Originally shared as a shorter post on LinkedIn.
    `
  },
  {
    slug: 'validate-llm-output-schema',
    title: 'How do you validate LLM output before your code acts on it?',
    summary: 'Valid JSON is not validation. Check model output against a schema, reject or repair mismatches, and run only allowed actions.',
    category: 'backend',
    publishDate: 'December 02, 2026',
    readTime: '6 min read',
    author: { name: 'Kamal Sroor', avatar: '/images/avatar.jpg' },
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531793908356329472/',
    content: `
Treat model output like any other input from outside your system. Validate it against a schema, reject or repair what does not match, and only run actions that are on an allowed list. Valid JSON only tells you the syntax is right. It says nothing about whether the content is correct.

## Valid JSON can still be wrong

The model returned JSON. Does that mean your code can use it? No. Valid JSON can still contain:

- A missing required field.
- A number sent as text, such as \`"42"\` instead of \`42\`.
- A date in the wrong format.
- An action name your system has never heard of.
- A value outside a sensible range, such as a refund of 100000.

If that output feeds code that writes to a database or calls an API, any of these becomes a production bug.

## What structured output modes do and do not do

Many providers offer a structured output mode that constrains the response to a JSON schema. This helps a lot with shape. It reduces broken JSON and missing fields.

It does not check your business rules. It cannot know that a refund must be under the order total, or that the user lacks permission. And your code still has to handle refusals, truncated responses and incomplete output, because those do not look like normal results.

## The three-step pattern

1. **Validate against a schema.** Types, required fields, formats, enums.
2. **Reject or repair.** If it fails, either return an error or retry once with the validation error in the prompt. Set a limit on retries.
3. **Allow-list actions.** Map the model's chosen action to a fixed set of functions. Anything else is refused.

Then add a fourth step for business rules, checked in code against real data.

## A FastAPI example with Pydantic

\`\`\`python
from enum import Enum
from pydantic import BaseModel, Field, ValidationError

class Action(str, Enum):
    refund = "refund"
    escalate = "escalate"
    reply = "reply"

class ModelDecision(BaseModel):
    action: Action
    order_id: int
    amount: float = Field(ge=0, le=1000)
    reason: str = Field(min_length=3, max_length=500)

def parse_decision(raw: str) -> ModelDecision | None:
    try:
        return ModelDecision.model_validate_json(raw)
    except ValidationError as err:
        log_validation_failure(raw, err)
        return None

async def handle(raw: str, user):
    decision = parse_decision(raw)
    if decision is None:
        return {"status": "needs_review"}
    order = await get_order(decision.order_id)
    # business rules live in code, not in the prompt
    if order.user_id != user.id or decision.amount > order.total:
        return {"status": "rejected"}
    return await HANDLERS[decision.action](decision, order)
\`\`\`

The enum is the allow-list. \`HANDLERS\` only has the three functions you wrote. If the model invents \`delete_account\`, validation fails before anything runs.

## Schema versus business rule

| Check | Where it belongs | Example |
|---|---|---|
| Type and format | Schema | \`amount\` is a number |
| Allowed values | Schema (enum) | action is one of three |
| Range | Schema | amount between 0 and 1000 |
| Ownership | Code with database | order belongs to this user |
| Relationship between fields | Code | refund not above order total |
| Permission | Code | user may issue refunds |

## Common mistakes

- Calling \`json.loads\` and trusting the result.
- Putting business rules only in the prompt.
- Retrying forever when validation fails.
- Running an action by name with \`getattr\` or a dynamic call.
- Ignoring refusals and partial output.
- Not logging failed validations, which are free data about where your prompt is weak.

## Handling failure

Plan for the bad case. A failed validation can trigger one retry with the error message, then a fallback: a safe default answer, a human review queue, or a clear error. Pick one per feature and test it.

## Checklist

1. Define a schema for every model output your code consumes.
2. Use a structured output mode if your provider has one.
3. Validate again on your side anyway.
4. Allow-list actions with an enum.
5. Check business rules against real data.
6. Cap retries and define a fallback.
7. Log every failure.

## Key takeaways

- Valid JSON is syntax, not validation.
- Structured output helps shape, but your rules still need code.
- Validate, reject or repair, then allow-list.
- Business rules belong in code, not only in the prompt.
- Log validation failures to improve the prompt.

Originally shared as a shorter post on LinkedIn.
    `
  },
  {
    slug: 'llm-cost-per-task',
    title: 'How do you compare LLM costs? Measure cost per task',
    summary: 'A cheaper model can cost more once retries, long prompts and human fixes count. Divide total cost by successful tasks to compare models.',
    category: 'ai',
    publishDate: 'December 02, 2026',
    readTime: '5 min read',
    author: { name: 'Kamal Sroor', avatar: '/images/avatar.jpg' },
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7532065777827491840/',
    content: `
Compare models by cost per successful task, not cost per token. Run each model on the same set of real tasks, count the successes and the total spend, then divide cost by successes. A cheaper model that needs retries, longer prompts or human fixes can cost more than a pricier one that gets it right the first time.

## Why price per token misleads

A price list tells you what a million tokens cost. It does not tell you how many tokens your task needs, or how often the result is usable.

A cheaper model can end up costing more overall if:

- It fails more often, so you retry and pay again.
- It needs a longer prompt with more instructions and examples to behave.
- Its answers need a person to check or correct them.
- It is slower, which costs you in user waiting time or timeouts.

The price per token is only one input. What you pay for a working result also depends on how many attempts and how much cleanup it takes.

## The method

1. Pick around 20 real tasks from your own work.
2. Run each model on all of them.
3. Count the successes and the total cost.
4. Divide cost by successful tasks.

The result is a rough view of what you pay for one working result. A small sample will not be perfect, but it is closer to your reality than a price list.

## An example with made-up numbers

These numbers are illustrative only, to show the calculation.

| | Model A (cheap) | Model B (larger) |
|---|---|---|
| Tasks run | 20 | 20 |
| Successful | 11 | 18 |
| Total API cost | 0.40 | 1.10 |
| Cost per successful task | 0.036 | 0.061 |
| Retries needed | 9 | 2 |
| Human fixes | 6 | 1 |

Model A looks cheaper per successful task, but once you add the time of the six human fixes, the picture can flip. Put a rough price on a person's time, and add it to the total. Your own numbers will differ, which is the point of measuring.

## Counting success needs a definition

You cannot divide by successes if you have not defined one. Write a pass rule for each task: a field extracted correctly, a valid schema, a human approval, a test passed. This is the same work as building an eval set, and the two should share cases.

## A small cost tracker in Python

\`\`\`python
from dataclasses import dataclass, field

@dataclass
class RunStats:
    model: str
    cost: float = 0.0
    attempts: int = 0
    successes: int = 0
    human_minutes: float = 0.0
    log: list = field(default_factory=list)

    def record(self, cost: float, ok: bool, human_minutes: float = 0.0):
        self.attempts += 1
        self.cost += cost
        self.successes += int(ok)
        self.human_minutes += human_minutes

    def cost_per_success(self, hourly_rate: float = 0.0) -> float | None:
        total = self.cost + (self.human_minutes / 60) * hourly_rate
        return total / self.successes if self.successes else None
\`\`\`

Record the cost of every attempt, including retries. Count a task as one success only when it passes your rule. Keep human time as a separate field so you can compare with and without it.

## Other things that change the number

- **Prompt length.** Input tokens are billed too. A long system prompt is paid on every call.
- **Caching.** If your provider or your own layer caches repeated context, effective cost drops.
- **Output length.** Verbose models cost more on output tokens.
- **Latency.** A slow model can force a larger timeout budget or hurt conversion.

## Common mistakes

- Choosing from a pricing page.
- Testing on made-up easy tasks.
- Ignoring retries and human review.
- Measuring once and never again, while models and prices change.
- Using a sample so small that one result swings the answer.

## Checklist

1. Choose 20 real tasks that reflect your traffic.
2. Define what counts as success for each.
3. Run every candidate model on all of them.
4. Record cost per attempt, retries and human time.
5. Divide total cost by successes.
6. Re-run when a model or price changes.

## Key takeaways

- Price per token is an input, not the answer.
- Cost per successful task includes retries, prompt size and human fixes.
- Twenty real tasks give a closer view than a price list.
- Define success before you measure.
- Repeat the test when models or prices change.

Originally shared as a shorter post on LinkedIn.
    `
  },
  {
    slug: 'llm-model-routing',
    title: 'Does every task need your biggest LLM? Model routing',
    summary: 'Usually not. Route simple tasks to a fast, cheap model and hard reasoning to a larger one, then verify the split with evals.',
    category: 'ai',
    publishDate: 'December 02, 2026',
    readTime: '6 min read',
    author: { name: 'Kamal Sroor', avatar: '/images/avatar.jpg' },
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531069420828409856/',
    content: `
Usually not. Classifying an intent, extracting a field and drafting a reply are different difficulties. Route simple tasks to a fast, cheap model and send hard reasoning to a stronger one. You keep quality where it matters and speed where users feel it. But you only know which tasks are simple if you measure.

## What model routing is

Model routing means choosing the model per request instead of using one model for everything. The router looks at the task, then sends it to the model that fits.

Sending every request to your strongest model means paying the top price and the top latency for work that a smaller model handles well. A user waiting for a one-word intent label does not need a large model thinking for several seconds.

## Different tasks, different difficulty

| Task | Typical difficulty | Starting point |
|---|---|---|
| Intent classification | Low | Small, fast model |
| Extract a field from a message | Low to medium | Small model with schema validation |
| Rewrite or summarize short text | Medium | Mid-size model |
| Draft a customer reply | Medium | Mid-size model, check with rules |
| Multi-step reasoning over documents | High | Larger model |
| Ambiguous request needing judgment | High | Larger model, maybe human review |

The table is a starting hypothesis, not a fact. Your data decides.

## Why measuring comes first

The catch is that you cannot tell which tasks are "simple" by looking at them. A task that seems trivial may fail on edge cases with a small model. A task that seems hard may work fine.

So routing depends on evals. For each task type, build a set of real cases. Run the small model and the large model on both. If the small model passes at an acceptable rate, route to it. If not, keep the larger one.

## How to build a router

There are three common designs, from simplest to most complex:

1. **Static routing by task type.** Your code already knows the task. The "classify intent" endpoint always uses the small model. This is the easiest and most predictable.
2. **Rules on input.** Short messages go small, long documents go large.
3. **Escalation.** Try the small model first. If validation fails or confidence is low, retry with the larger one.

Start with static routing. Add escalation when evals show the small model fails only on a minority of cases.

## A FastAPI example

\`\`\`python
from enum import Enum

class Tier(str, Enum):
    small = "small"
    large = "large"

MODEL_FOR_TIER = {
    Tier.small: "your-small-model",
    Tier.large: "your-large-model",
}

TASK_TIER = {
    "classify_intent": Tier.small,
    "extract_fields": Tier.small,
    "draft_reply": Tier.small,
    "analyze_contract": Tier.large,
}

async def run_task(task: str, payload: dict):
    tier = TASK_TIER.get(task, Tier.large)  # unknown tasks go to the safe default
    result = await call_model(MODEL_FOR_TIER[tier], task, payload)
    if not passes_checks(task, result) and tier is Tier.small:
        # escalate once, record it so you can tune the routing
        log_escalation(task)
        result = await call_model(MODEL_FOR_TIER[Tier.large], task, payload)
    return result
\`\`\`

Two details are worth copying. Unknown tasks default to the stronger model, so a missing rule fails safe. And every escalation is logged, so you can see which task types should move up or down.

## What to measure

- Pass rate per task type and per model.
- Latency at the median and the slow tail.
- Cost per successful task.
- Escalation rate. If most small-model calls escalate, you pay twice.

## Common mistakes

- Routing by gut feeling with no eval.
- No fallback when the small model fails.
- Escalating so often that total cost rises.
- Changing the model without re-running the eval set.
- Routing on a signal that users can manipulate.

## Checklist

1. List your task types.
2. Build a small eval set for each.
3. Run a small and a large model on all of them.
4. Route the passing task types to the small model.
5. Keep a safe default and one escalation path.
6. Log routing decisions and re-check monthly.

## Key takeaways

- Not every request needs the biggest model.
- Route simple tasks to cheap, fast models and hard reasoning to stronger ones.
- Evals tell you which tasks are really simple.
- Static routing first, escalation later.
- Log decisions so you can tune the router.

Originally shared as a shorter post on LinkedIn.
    `
  },
  {
    slug: 'context-engineering-llm',
    title: 'Why a bigger context window will not fix irrelevant context',
    summary: 'More tokens do not mean better answers. Treat context as a budget: retrieve, rank and compress so only what matters reaches the model.',
    category: 'ai',
    publishDate: 'December 02, 2026',
    readTime: '6 min read',
    author: { name: 'Kamal Sroor', avatar: '/images/avatar.jpg' },
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531432037765877761/',
    content: `
A bigger context window does not fix irrelevant context. Every unrelated token makes the few paragraphs that matter harder to find and use, and it can raise cost. Treat context as a scarce resource: decide what earns a place through retrieval, ranking, compression and a hard budget.

## Context is not empty space to fill

It is easy to put everything in the prompt: all the documents, the full chat history, every detail that might help. It feels safe, because nothing seems to be missing.

But extra text is not free:

- Parts that do not relate to the question can reduce answer quality.
- Cost can rise, depending on the model and how it is priced. Caching may offset part of that.
- Latency grows with input size.
- Debugging gets harder, because you cannot tell which part the model used.

The question changes from "how much can we fit?" to "what deserves to be included?"

## What context engineering means

Context engineering is the work of deciding what goes into the model's input for each request. The main tools are:

1. **Retrieval.** Fetch only the passages related to this question.
2. **Ranking.** Order them so the most useful are first, and drop the rest.
3. **Compression.** Summarize older chat turns or long documents.
4. **A budget.** Set a maximum token count per section and enforce it.

## A budget by section

A simple way to start is to divide the prompt into labeled sections with a limit for each.

| Section | Content | Example budget |
|---|---|---|
| System instructions | Role, rules, output format | 500 tokens |
| Retrieved passages | Top ranked chunks | 2,000 tokens |
| Conversation memory | Summary plus last few turns | 800 tokens |
| User question | The current message | Not limited |
| Tool results | Trimmed outputs | 700 tokens |

The numbers above are examples. Choose yours by testing, and tie them to your eval set.

## An example in Python

\`\`\`python
def build_context(question: str, history: list[str], chunks: list[dict], budget: int = 3000) -> str:
    # 1. keep only chunks that clear a relevance threshold, best first
    ranked = sorted(
        (c for c in chunks if c["score"] >= 0.55),
        key=lambda c: c["score"],
        reverse=True,
    )
    parts, used = [], 0
    for c in ranked:
        cost = count_tokens(c["text"])
        if used + cost > budget * 0.7:
            break
        parts.append(f"[{c['id']}] {c['text']}")
        used += cost
    # 2. compress older history, keep the last two turns verbatim
    memory = summarize(history[:-2]) if len(history) > 2 else ""
    recent = "\\n".join(history[-2:])
    return "\\n\\n".join(["Sources:", *parts, "Summary so far: " + memory, "Recent:", recent])
\`\`\`

The function stops adding chunks when the budget is used, and it drops chunks below a relevance score. It also shortens old history. In production, count tokens with your model's tokenizer and record what was included for every request.

## Why more is often worse

Models do not use all parts of a long input equally well. Relevant details buried in the middle of a long prompt can be missed, and conflicting passages push the model to blend them. A short, focused context gives it less to get wrong.

This is something to test, not assume. Compare answer quality at different context sizes on your own eval cases.

## Common mistakes

- Pasting entire documents when two paragraphs would do.
- Sending the full chat history on every turn.
- Retrieving a fixed top-k with no relevance cutoff.
- Not recording which context went into each answer.
- Assuming a larger window removes the need to choose.

## Checklist

1. Label the sections of your prompt.
2. Give each one a token budget.
3. Add a relevance threshold for retrieved chunks.
4. Summarize old conversation turns.
5. Log what was included per request.
6. Compare quality at smaller and larger budgets on your eval set.

## Key takeaways

- Context is a limited resource, not storage.
- Irrelevant tokens reduce quality, and may add cost and delay.
- Retrieve, rank, compress and cap what goes in.
- Set budgets per section and test them.
- A bigger window helps only if what fills it is the right content.

Originally shared as a shorter post on LinkedIn.
    `
  },
  {
    slug: 'ai-agent-guardrails-permissions',
    title: 'How do you add guardrails to an AI agent that takes actions?',
    summary: 'Check permissions outside the model, limit its authority, require human approval for risky actions, and treat external content as untrusted data.',
    category: 'ai',
    publishDate: 'December 02, 2026',
    readTime: '7 min read',
    author: { name: 'Kamal Sroor', avatar: '/images/avatar.jpg' },
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531235705675755520/',
    content: `
Separate what the model suggests from what the system allows. Check permissions, limits and approvals in code outside the model, give the agent the least authority it needs, require a human for actions you cannot undo, and treat any external content as untrusted data. A better prompt helps, but it is not enough on its own.

## Quality is not the same as authority

When an AI can issue a refund or edit a record, judging the quality of its answers is not enough. A second question matters: what is it allowed to do at all?

The model can propose an action. Whether that action is permitted must be decided outside the model. Ask:

- Does this user have the right to do this?
- Is the amount inside the limit?
- Does the action need a human to approve it?
- Can it be undone if it turns out to be wrong?

Not every action can be reversed. So define these limits before execution, not after an incident.

## Propose versus execute

Design every AI feature with two steps. The model produces a **proposal**: an action name and parameters. A separate **policy layer** in your backend decides what happens to it.

| Risk level | Example | What the policy does |
|---|---|---|
| Read-only | Look up an order status | Allow, with access checks |
| Low-impact write | Add an internal note | Allow, log it |
| Reversible, bounded | Refund below a set amount | Allow within limit, log it |
| Large or irreversible | Large refund, delete data, send external email | Require human approval |
| Not on the list | Anything else | Deny |

## The second risk: instructions hidden in content

An AI reading a file, web page or email should not let that content change the job you gave it. But external content can contain text that tries to steer the model instead of being plain data. This is one form of **prompt injection**.

That content may arrive from a web page, a document or a message, not necessarily from the person using your system. So a user with good intentions can still trigger a bad action by asking the agent to read a bad file.

Prompt wording helps, and separating instructions from content is part of good design. It does not make the risk disappear. The stronger defense is not giving the agent authority that it should not have in the first place. The idea is not to stop it from reading data. It is to avoid handing it power that is not its to use.

## A policy layer in Python

\`\`\`python
from dataclasses import dataclass

@dataclass
class Proposal:
    action: str
    params: dict

ALLOWED = {"lookup_order", "add_note", "refund"}
REFUND_AUTO_LIMIT = 50  # example limit, set from your own rules

async def decide(p: Proposal, user) -> str:
    if p.action not in ALLOWED:
        return "deny"
    if p.action == "refund":
        order = await get_order(p.params["order_id"])
        if order.user_id != user.id and not user.is_support:
            return "deny"
        if p.params["amount"] > order.total:
            return "deny"
        if p.params["amount"] > REFUND_AUTO_LIMIT:
            return "needs_approval"
    return "allow"

async def execute(p: Proposal, user):
    verdict = await decide(p, user)
    audit_log(user.id, p, verdict)
    if verdict == "deny":
        return {"status": "denied"}
    if verdict == "needs_approval":
        ticket = await create_approval(p, user)
        return {"status": "pending", "approval_id": ticket.id}
    return await HANDLERS[p.action](**p.params)
\`\`\`

Notice what the model does not control: the allow-list, the limit, the ownership check and the approval path. The model's output cannot change them.

## Least privilege for tools

Give each agent only the tools and credentials its task needs.

- A support agent that reads orders does not need a delete tool.
- Use a service account with narrow scopes instead of an admin token.
- Scope every call to the end user's own data, using the user's identity, not the agent's.
- Limit how many actions an agent may take per run.

## Handling external content

- Mark external text as data in the prompt, and keep it apart from instructions.
- Do not let a tool result decide which tool runs next without a check.
- Strip or flag links and hidden text where you can.
- Test with files that contain instructions, and see what the agent does.

## Common mistakes

- Relying on "never do X" in the system prompt.
- Giving the agent an admin credential for convenience.
- Checking permission only at the start, not at each action.
- Approval steps that show the human no useful detail.
- No audit log of proposed and executed actions.

## Checklist

1. List every action the agent can trigger.
2. Classify each by impact and reversibility.
3. Enforce permission and limits in code, per action.
4. Add human approval above a threshold.
5. Give the agent narrow credentials.
6. Log every proposal and decision.
7. Test with hostile documents.

## Key takeaways

- The model suggests. The system decides.
- Permissions, limits and approvals live outside the model.
- External content is data, not instructions.
- Prompt tuning helps but does not replace authority limits.
- Log and test the risky paths before launch.

Originally shared as a shorter post on LinkedIn.
    `
  },
  {
    slug: 'ai-workflow-vs-agent',
    title: 'Workflow or agent? How to choose and debug AI answers',
    summary: 'Use a fixed workflow when you know the steps. Use an agent only when the path varies, and log enough to replay any bad answer.',
    category: 'ai',
    publishDate: 'December 02, 2026',
    readTime: '7 min read',
    author: { name: 'Kamal Sroor', avatar: '/images/avatar.jpg' },
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531388594410651648/',
    content: `
Use a workflow when you know the steps and their order up front. Use an agent only when the task needs to choose different steps and tools based on what it finds along the way. Either way, log enough per request to investigate a bad answer later.

## Not every problem needs an agent

If you already know the steps and their order, a clear workflow can finish the job. It is also easier to test and easier to watch in production.

A fixed workflow looks like this: classify the request, retrieve documents, draft an answer, validate it, return it. Each step has a defined input and output. When something breaks, you know which step to look at.

An agent is different. It decides which step or tool to use next, based on what it has just seen. That is useful when the path really varies. It also gives you more things that can go wrong.

## When an agent is justified

Consider an agent when:

- The number and type of steps differ a lot between requests.
- The next action depends on results you cannot predict.
- A fixed flow would need so many branches that it becomes unreadable.

A variable path alone is not a reason to leave it unbounded. If you use an agent, you need to know three things up front: when it stops, what it can cost, and how you judge the result.

## Comparison

| | Workflow | Agent |
|---|---|---|
| Steps decided by | Your code | The model at run time |
| Testing | Step by step, predictable | Harder, many possible paths |
| Cost per request | Fairly stable | Can vary widely |
| Latency | Predictable | Varies with number of steps |
| Debugging | Look at the failing step | Replay the full trace |
| Best for | Known process | Open-ended tasks |

My rule is to start with the simplest design that does the job, and add complexity only when a real need shows up, not because a tool name is new.

## Bounding an agent

If you choose an agent, put limits around it:

- A maximum number of steps.
- A maximum cost or token budget per run.
- A time limit.
- An allow-list of tools.
- A defined way to finish or hand over to a person.

\`\`\`python
async def run_agent(task: str, max_steps: int = 6, max_cost: float = 0.50):
    state = {"task": task, "history": [], "cost": 0.0}
    for step in range(max_steps):
        decision = await plan_next(state)  # model picks a tool or finishes
        state["cost"] += decision.cost
        if state["cost"] > max_cost:
            return {"status": "stopped", "reason": "budget"}
        if decision.kind == "final":
            return {"status": "done", "answer": decision.answer}
        if decision.tool not in TOOLS:
            return {"status": "stopped", "reason": "unknown tool"}
        result = await TOOLS[decision.tool](**decision.args)
        state["history"].append((decision.tool, decision.args, result))
    return {"status": "stopped", "reason": "max steps"}
\`\`\`

The loop cannot run forever, cannot overspend, and cannot call tools you did not list.

## Can you replay a bad answer?

A user says the answer was wrong. You open the logs and see only the final text. Without the prompt version, the input, the retrieved context, the model and the tool calls, it is very hard to understand what happened.

Even with all of that, an exact replay is not guaranteed, because model outputs can vary between runs. But good logs let you investigate, test a fix against the same input, and see whether the problem was the prompt, the retrieval or a tool.

Log for every request:

- Prompt version.
- Model and settings.
- Input and retrieved context.
- Tool calls and their results.
- Output, latency and cost.

Redact personal data before it is stored.

## A log record in TypeScript

\`\`\`typescript
interface AiTrace {
  requestId: string;
  promptVersion: string;
  model: string;
  settings: { temperature: number; maxTokens: number };
  input: string;
  retrieved: { id: string; score: number }[];
  toolCalls: { name: string; args: unknown; result: unknown }[];
  output: string;
  latencyMs: number;
  costUsd: number;
  createdAt: string;
}

export async function saveTrace(trace: AiTrace) {
  const safe = { ...trace, input: redact(trace.input), output: redact(trace.output) };
  await db.insert("ai_traces", safe);
}
\`\`\`

With this, a bad answer becomes a case you can reload, change one thing, and compare. Add it to your eval set so it cannot return unnoticed.

## Common mistakes

- Building an agent for a process you can write as five steps.
- No step or cost limit.
- Logging only the final text.
- Storing personal data in traces without redaction.
- Not turning production failures into test cases.

## Checklist

1. Write the steps of the task. If they are fixed, build a workflow.
2. If the path varies, use an agent with step, cost and time limits.
3. Allow-list tools.
4. Log prompt version, model, input, context, tool calls, output, latency and cost.
5. Redact personal data.
6. Add each bad answer to your evals.

## Key takeaways

- Start with the simplest design that works.
- Choose an agent only when the path truly varies, and bound it.
- Workflows are easier to test and watch.
- Log enough to investigate any bad answer.
- Turn failures into test cases.

Originally shared as a shorter post on LinkedIn.
    `
  }
];
