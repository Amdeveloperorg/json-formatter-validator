# JSON Formatter & Validator

A free, open-source, browser-based JSON formatter, validator and minifier developed by **Am Developer**.

**Website:** [Open JSON Formatter](https://amdeveloper.site/projects/json-formatter.html) (available after website deployment).

## Features

- Format JSON with 2, 4 or 8 spaces, or tabs.
- Validate JSON syntax and display parsing errors.
- Minify JSON without changing tokens.
- Preserve original numeric literals, string escapes, duplicate keys and key order instead of reserializing parsed objects.
- Upload JSON files up to 1 MiB, copy output, download JSON, reuse results and load sample data.
- Responsive blue-and-white layout with Am Developer branding and SEO metadata.
- No backend, account or third-party JavaScript libraries. JSON input is processed locally; the logo is loaded from Am Developer's website.

## How to use

1. Open `json-formatter.html` in a modern browser.
2. Paste JSON data or choose a local JSON file.
3. Select an indentation style and click **Format JSON**, **Validate** or **Minify**.
4. Copy or download the formatted or minified result.

## Example

Input:

```json
{"name":"Am Developer","active":true}
```

Formatted output:

```json
{
  "name": "Am Developer",
  "active": true
}
```

## Implementation and limits

HTML5, CSS3 and vanilla JavaScript. The tool uses the native JSON parser to validate syntax, then changes whitespace between tokens rather than serializing the parsed object. A leading byte-order mark is removed. Duplicate key detection and JSON Schema validation are not supported. Pasted input is limited to 1,048,576 UTF-16 code units; file uploads are limited to 1 MiB. Pretty-printing is limited to 100 nesting levels and 10,485,760 output code units. Minification does not apply the pretty-print depth limit.

## Testing

With Node.js 18 or newer:

```bash
node --test tests/json.test.cjs
```

The tests extract the core formatting function directly from the standalone HTML file. No package installation is required.

## Deployment

Upload `json-formatter.html` to your web server's `public_html/projects/` folder. No common index page, database or build step is required.

Canonical URL: https://amdeveloper.site/projects/json-formatter.html

## License

MIT — see [LICENSE](LICENSE). Am Developer branding is not granted under the code license.
