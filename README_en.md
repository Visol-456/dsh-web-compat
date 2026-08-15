# @visol-456/dsh-web-compat

DeepSeek Harness web compatibility plugin. It fixes the official conversation UI crash when attaching images over plain-http LAN access (a non-secure context where `crypto.randomUUID()` is unavailable), and adds a "Web 兼容" status card to Settings.

## How it works

- Browsers only expose `crypto.randomUUID()` in secure contexts (HTTPS, localhost, 127.0.0.1).
- Accessing `http://192.168.3.2:3080` is not a secure context, so `crypto.randomUUID` is `undefined`.
- `crypto.getRandomValues()` remains available in non-secure contexts, so this plugin injects a standards-compliant UUID v4 polyfill at the top level of the client bundle.
- The plugin also registers a Settings section showing whether the current context is secure and where `randomUUID` comes from.

## Usage

```bash
dsh plugin add @visol-456/dsh-web-compat
```

## Development

```bash
npm install
npm test
npm run build
```

## License

MIT
