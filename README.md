# Quantum Vikas — Java & MCA placement study site

[Open Quantum Vikas](https://vikaspandayrk-cell.github.io/quantum-vikas/)

An independent Hindi-English study app with a topic-wise A2Z sheet, Java solutions and self-paced placement preparation. Static HTML, CSS, JavaScript and a bundled WebAssembly Java compiler. No builds, backend, passwords, tracking scripts, memberships, external fonts or paid APIs required.

[GitHub पर upload करने और Java चलाने के लिए हिंदी guide](START-HERE.md)

## सबसे पहले चलाएँ

1. ZIP को extract करें। Files एक साथ रखें।
2. Java compiler चलाने के लिए GitHub Pages या localhost पर खोलें। सीधे file खोलने पर browser Web Workers को block कर सकता है।
3. स्थिर local progress के लिए नीचे दिया local server या GitHub Pages इस्तेमाल करें। File URLs पर storage का व्यवहार browser पर निर्भर करता है।
4. A2Z DSA Sheet में कोई topic खोलें। Study material से lesson चुनें या सवाल पर click करके editor खोलें।

For a stable local origin, run this from the extracted folder with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ in a current browser. On Windows you can use `py -m http.server 8000 --bind 127.0.0.1` instead.

## GitHub Pages

1. Sign in to GitHub and create a new repository. Choose **Public** to use Pages on GitHub Free. A public repository exposes its source. Keep credentials and personal backup JSON out of it.
2. Use **Add file → Upload files** or the empty repository's upload link. Upload the **extracted contents**, keeping `index.html` in the repository root alongside the JS and CSS files. Uploading only the ZIP will not publish the app. Commit to `main`.
3. Open **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, then **main** and **/(root)**. Save.
4. Check the deployment in Actions. Once it succeeds, use **Visit site** under Pages. A normal project address looks like `https://YOUR-USERNAME.github.io/YOUR-REPO/`. All asset links are relative and navigation uses URL fragments.
5. If you see 404, confirm that the selected branch and folder contain a lowercase `index.html` directly. Refresh after the Pages deployment finishes.

[GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Learning and practice

- Choose any of the 30 self-paced Java and DSA lessons. Step through each dry run, answer the quick check, solve a related exercise, and mark the lesson complete. The 20 sheet sections reflect the public [Striver A2Z roadmap](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet). The grouping and examples are original. This project has no official affiliation and does not contain paid videos, paid editorials, or a question-by-question copy of that sheet.
- Search across topics or problem titles. Filter by difficulty, status and exercise type, use Zen mode or try a random match. Study material opens the lessons for a topic. Video links open external YouTube lessons by their original creators. They vary in language and some use C++ to illustrate the same algorithm. No video files are hosted here.
- SQL Practice includes six guided clause-ordering exercises with sample results and Hindi hints. It compares clause order and has no database engine.
- Under DSA Problems, start with **Type → Core** for 100 standalone exercises. **Combo** contains 400 generated two-stage tasks built from 20 sequence transformations × 20 analysis questions. These combine familiar algorithms. They are not 400 additional independent interview patterns. Multiple input cases for one question count as one problem.
- All 500 tasks have a complete Java reference program, 3–15 supplied cases, an approach, complexity notes, and an editable draft area. A reference approach may trade speed for clarity. There are no separate brute, better and optimal implementations for every problem. Some tasks have optional links to related LeetCode exercises with different signatures or requirements. External links require internet and may change.
- Placement preparation includes 19 core CS cards, 4 HR and spoken interview prompts and 8 aptitude guides. The pool has 128 multiple-choice questions, including repeated numerical patterns with different inputs. The nine timed assessments draw from this pool. The mixed mock has 20 questions in 20 minutes. Complete it to see a score, answer review and topics to revisit.
- Use the search button or the slash key from the main page to look up titles. Bookmarks, notes and completed work are available from Bookmarks, My Notes and the sheet filters. Finishing an item, checking an answer or submitting a test records a study day.

## Browser compiler

**Java IDE** is a standalone playground. Keep a public Main class without a package. **Run code** or Ctrl/Cmd+Enter runs your main method with the standard input supplied before launch. **Test all** or Ctrl/Cmd+Shift+Enter runs the complete program with each of up to 20 custom stdin and expected stdout pairs.

In **DSA Problems**, fill the starter functions and replace the placeholder throws. Preserve all names and argument types used by the examples. **Run code** runs your main. **Test case** and **Test all** compile a generated driver alongside your functions, bypass your main, then run the selected case or all cases for this problem. The driver uses the setup statements in the examples. The answer comes only from your code. A changed example selector changes Test case and the reference sample, not your draft.

Each test starts a fresh program instance with separate state. A compile error prevents execution. A timeout or Stop ends the worker and interrupts the remaining cases. The UI allows 90 seconds each for loading and compilation, 12 seconds for a normal run and 10 seconds for each test. Stdout is limited to 65,536 characters and stderr to 16,384. Expected output comparison normalizes line endings and trims the outside of the text. Ordering and internal spacing matter. Only bundled examples or your own tests are checked. There are no external hidden cases.

Serve the project via HTTPS or a local HTTP server. The site fetches the roughly 8 MB compiler from its own java-runtime folder on first use. No paid API, server-side execution, developer account, build command or remote code submission is needed. Use a recent browser supporting WebAssembly GC and workers. Avoid running untrusted code. Large programs, heavy recursion, reflection, native code, multithreading, files and some desktop JDK APIs may not work as they do on a conventional JVM. Compilation can be slow on mobile. The standalone JDK fallback is to download Main.java and run it locally with JDK 17+ using the command below.

```sh
java Main.java
```

## Data and backup

All progress uses browser localStorage, scoped to the current origin. Private browsing, storage limits or clearing site data can remove it. Changing domains, browsers or devices does not transfer it automatically. Use **Settings → Export JSON** and then **Import JSON** on the destination. Import replaces local progress after confirmation. An unfinished timed test is not restored from a backup. Backup files may contain personal notes and drafts and should stay out of Git.

This app uses its own progress key. On first launch, it can copy saved work from the previous app on the same browser origin. It skips unfinished tests and leaves the original site's key untouched. On a new browser, the profile defaults to Learner. Edit the name in Settings. Change the localStorage key in app.js if hosting multiple independent copies on the same origin.

## Files and testing

- `index.html` and `style.css` supply the responsive layout and themes.
- `app.js` handles navigation, local state, timers, notes, scoring, filtering, backup and editor actions.
- `art.js` contains the Quantum Vikas logo and the original SVG Java illustration.
- `content.js` contains the curriculum, core exercises and assessments.
- `challenges.js` adds algorithms, groups sample cases and combines task stages.
- `learning.js` contains worked examples, guided dry runs and review questions.
- `tests/verify.cjs` validates the bundled exercises. With Node.js 20+ and JDK 17+ installed, run `node tests/verify.cjs` from this directory. No npm installation is necessary. The test batches the formatted reference programs into temporary Java classes, compiles them, runs them and checks 2,284 outputs. Passing samples does not prove correctness for all possible inputs.
- `tests/browser-checks.md` gives manual browser checks. The tests are optional for learners. Include the complete java-runtime folder for the compiler.

- `compiler.js` and `compiler.css` implement the workspace. `cases.js` extends test inputs and `judge.js` builds each starter and Java test driver.
- `node tests/starters.cjs` checks the 500 starter programs and their test drivers with the JDK. `node tests/wasm.cjs` checks the 2,284 bundled cases against the browser toolchain under Node.js 24 in batches. It uses the bundled worker in a local test harness without external services. Both can take a few minutes.

## Toolchain credits

The bundled compiler is based on [@live-codes/java-wasm 0.1.0](https://www.npmjs.com/package/@live-codes/java-wasm/v/0.1.0). The worker changes for Quantum Vikas add batch execution, output bounds, progress events, static hosting compatibility and disabled external file fallback. The compiler and class library binaries are unchanged. See [LICENSE](java-runtime/LICENSE) and [third-party notices and source details](java-runtime/THIRD-PARTY-NOTICES.md) for the upstream terms, including OpenJDK and TeaVM. The original package sources are available at [live-codes/java](https://github.com/live-codes/java).

## Permission

You may use, modify, redistribute and host the original project files and study material free of charge. This permission does not cover the bundled compiler components or materials on linked websites. Their own licenses apply. The project is supplied as-is without warranty.

