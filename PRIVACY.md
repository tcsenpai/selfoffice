# SelfOffice Privacy

SelfOffice opens, edits, and saves documents locally. It has no accounts, no
hosted backend, and sends no analytics or telemetry.

AI features send requests only when you use them, and only to the provider you
configured: the `claude` or `codex` CLI on your machine (which talk to their
vendors under your own login), a vendor API with your own key, or your own
server. Web search uses the free keyless chain (Parallel Search MCP, then
DuckDuckGo) unless you select a keyed provider. Image generation and media
analysis are off until you configure a provider.

API keys are stored only on this device, in a settings file that only your user
account can read (it is not encrypted). Network traffic happens only to the AI
and search providers you configure.

## Search reranking (off by default)

File search runs on this device: the index is built from your local files, is
queried locally, and is never uploaded. If you turn on **Jev search
reranking** in Settings, a search with two or more hits whose judgement is not
already cached also sends one request to the decision-model endpoint you
selected. That request contains:

- the query text
- up to 20 excerpts (at most 1,200 characters each), with each excerpt's file
  name and the name of its parent folder

Excerpts are document content, so they leave the device whenever reranking is
enabled. The request is capped at 24 KB and the reply at 1 MB; judgements are
cached in memory for 30 minutes. If the endpoint fails or times out, the local
ranking is used unchanged.

Selecting a local endpoint — Kev, Rizzo Flow, or a custom URL on this machine —
keeps that request on the device. A custom URL pointing at a server you host
sends the excerpts to that server instead of a vendor. Turning **Jev search
reranking** off stops these requests entirely.
