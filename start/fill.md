# How Claude fills this page

This page is a private project manager. It keeps everything in its own database, in the collection `marks`. Write one document per project, and one document for chats. Read what is there first, and keep what the person wrote.

Rules
- Read only the account of the person who asked. Put nothing on the page that is personal: health, money, family, private messages, passwords or keys.
- Don't change their repos, chats or pages.
- Never invent activity. Take days from commits, or leave the list empty.
- Every document needs `at`, the current time in ISO form. The page uses it to tell which copy is newer.

## A project: `marks/proj-<short-name>`

```json
{
  "at": "2026-01-05T10:00:00.000Z",
  "name": "Pocket Garden",
  "type": "Apps",
  "s": "A plant diary for balconies",
  "next": "Add the watering reminder",
  "now": "The first version works on phones.",
  "status": "active",
  "last": "2026-01-04",
  "lastWhat": "Repo: new home screen",
  "days": ["2026-01-02", "2026-01-04"],
  "links": [
    { "t": "pocket-garden", "u": "https://github.com/name/pocket-garden", "access": "private" },
    { "t": "Pocket Garden", "u": "https://example.com/", "access": "public" }
  ],
  "made": "2026-01-05T10:00:00.000Z"
}
```

- `type` is one of: Apps, Games, Research, Creative, Writing, Business, Personal.
- `status` is one of: active, quiet, finished, hold.
- `s` and `next` are a few plain words each.
- `days` are the dates with commits in the last 26 weeks.
- When you update a project, change only what is new, and keep the rest of the document.

## Chats and Claude projects: `marks/chats`

One document. The key is the link, copied exactly from the list you read. Never build a link from a guess.

```json
{
  "at": "2026-01-05T10:00:00.000Z",
  "set": {
    "https://claude.ai/chat/...": { "t": "Name of the chat", "p": "pocket-garden", "on": "2026-01-04", "off": false }
  }
}
```

- `p` is the project's short name, without `proj-`, or an empty string.
- Leave entries that say `"off": true` alone. The person removed those.

## What Claude is working on: `marks/tasks`

Optional, and only from a list of tasks you can read. The page shows it as live for 45 minutes after `checked`, so write the time you really read it.

```json
{
  "at": "2026-01-05T10:00:00.000Z",
  "checked": "2026-01-05T10:00:00.000Z",
  "items": [{ "s": "w", "p": "pocket-garden", "in": "Garden channel", "t": "Build the reminder screen", "on": "2026-01-05T09:50:00.000Z", "u": "https://claude.ai/messages/..." }]
}
```

- `s` is `w` for working, `r` for ready for the person, `s` for stopped.
