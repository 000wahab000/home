# Visual QA without a browser extension

**Headless Chrome screenshots** (no install needed):
`& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=4000 --window-size=1440,900 "--screenshot=<out.png>" "http://localhost:8080/#card"`

**Gotcha: phone widths lie.** Headless Chrome won't lay out narrower than about 500px, so `--window-size=390,844` shows a cropped 500px layout and fakes overflow bugs. Fix: put a throwaway page in `src/` with `<iframe style="width:390px;height:844px" src="index.html#card">` (one per state) and screenshot that page at a wide window size. Delete the harness afterwards; it must never be deployed.

**agy headless:** attach the prompt to the flag (`"--print=$p"`) and strip inner double quotes, because PowerShell splits on them. Headless agy auto-denies its own tools, so paste file content and palettes into the prompt.

**Georgia numerals:** Georgia's old-style figures render `000` like `ooo` (e.g. "github.com/000wahab000"). Use `font-variant-numeric: lining-nums`.
