# NU CTF - Reflected XSS, script tags blocked

> **Intentionally vulnerable.** A CTF challenge for Nile University, vulnerable on purpose. Do not deploy this as-is.

## The challenge

The same reflected XSS setup as `NU_reflected`, with one difference: a naive filter strips `<script>` tags. The injection is still there, so the player has to reach for an event handler or another vector instead of the obvious one.

Flag comes from the `FLAG` environment variable.

## Run it

```bash
npm install
FLAG=your_flag_here node app.js
```

## Part of a set

`NU_reflected` (easy), this repo (filtered), `NU_storedxss` (persistence), `NileUni_pholisci_CTF` (SQL injection), `NU_fronsics` (forensics).
