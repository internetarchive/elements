// Helpers for the `quality` job's workflow annotations. quality.mjs prints a
// `::warning` line for each finding on a line the PR adds, so it shows on the
// PR's Files changed tab.

// GitHub shows at most 10 warning annotations per step, so more are not worth
// printing. The step summary carries the rest.
export const MAX_ANNOTATIONS = 10;

/** Maps each file in a unified `git diff` to the new-side lines it adds. */
export function addedLinesByFile(diff) {
  const byFile = new Map();
  let lines = null;
  let inHunk = false;
  let next = 0;
  for (const line of diff.split('\n')) {
    if (line.startsWith('diff --git ')) {
      lines = null;
      inHunk = false;
    } else if (!inHunk && line.startsWith('+++ ')) {
      lines = line === '+++ /dev/null' ? null : new Set();
      // git adds a trailing tab after paths that contain spaces.
      if (lines) byFile.set(line.slice(6).replace(/\t$/, ''), lines);
    } else {
      if (line.startsWith('@@')) inHunk = true;
      const hunk = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line);
      if (hunk) next = Number(hunk[1]);
      else if (lines && line.startsWith('+')) lines.add(next++);
      else if (lines && line.startsWith(' ')) next++;
    }
  }
  return byFile;
}

// Workflow commands treat these characters as syntax.
const escapeData = text =>
  text.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
const escapeProperty = text =>
  escapeData(text).replace(/:/g, '%3A').replace(/,/g, '%2C');

/** One `::warning` workflow command. */
export function annotation({ file, line, title, message }) {
  return `::warning file=${escapeProperty(file)},line=${line},title=${escapeProperty(title)}::${escapeData(message)}`;
}

/**
 * The annotations for findings (`{ file, line, rule, message }`) that sit on
 * added lines, in file and line order, and how many more there were.
 */
export function annotationsFor(findings, added, max = MAX_ANNOTATIONS) {
  const onAddedLines = findings
    .filter(({ file, line }) => added.get(file)?.has(line))
    .sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
  return {
    lines: onAddedLines.slice(0, max).map(f =>
      annotation({
        file: f.file,
        line: f.line,
        title: `Code quality: ${f.rule}`,
        message: f.message,
      }),
    ),
    omitted: Math.max(0, onAddedLines.length - max),
  };
}
