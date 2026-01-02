# 🐚 nlsh — Natural Language Shell

> Type English. Get shell commands. Powered by **Groq**.

```
$ nlsh "find all log files larger than 10mb modified this week"

  ❯ find . -name "*.log" -size +10M -mtime -7

  ✔ Run this command? › Yes
```

---

## Features

- 🧠 **Groq-powered** — uses `llama-3.3-70b-versatile` for fast, accurate command generation
- 🛡️ **Safety check** — refuses dangerous commands automatically
- 💬 **`--explain`** — explains what the command does before running
- 🔍 **`--dry`** — preview without executing
- ⚡ **`--yes`** — skip confirmation for scripting
- 🖥️ **OS & shell aware** — adapts to your platform (macOS, Linux, Windows)
- 🔐 **Secure key storage** — API key saved locally, never sent anywhere else

---

## Install

```bash
npm install -g nlsh
```

Or run without installing:

```bash
npx nlsh "list all docker containers"
```

---

## Setup

Get a free Groq API key at [console.groq.com/keys](https://console.groq.com/keys), then:

```bash
nlsh login
```

Or use an environment variable:

```bash
export GROQ_API_KEY=your_key_here
```

---

## Usage

```bash
# Basic usage
nlsh "show disk usage by folder"

# Interactive mode (no query = prompts you)
nlsh

# Just show the command, don't run it
nlsh --dry "compress all images in this folder"

# Explain the command before running
nlsh --explain "kill the process on port 3000"

# Skip confirmation (for scripts)
nlsh --yes "list files sorted by size"
```

---

## Commands

| Command | Description |
|---|---|
| `nlsh <query>` | Translate and run a natural language query |
| `nlsh login` | Save your Groq API key |
| `nlsh logout` | Remove your saved API key |
| `nlsh config` | Show config file location |

## Options

| Flag | Description |
|---|---|
| `-d, --dry` | Show command without running |
| `-e, --explain` | Explain the command before running |
| `-y, --yes` | Skip confirmation prompt |

---

## Tech Stack

- **[Groq](https://groq.com/)** — LLM backend (fast inference)
- **[commander](https://github.com/tj/commander.js)** — CLI framework
- **[@clack/prompts](https://github.com/natemoo-re/clack)** — terminal UI
- **[execa](https://github.com/sindresorhus/execa)** — shell execution
- **[chalk](https://github.com/chalk/chalk)** — terminal colors
- **[conf](https://github.com/sindresorhus/conf)** — config/key storage

---

## License

MIT
