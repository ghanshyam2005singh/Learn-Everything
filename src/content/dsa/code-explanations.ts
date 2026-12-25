export interface CodeLineExplanation {
  lineNumber: number;
  code: string;
  explanation: string;
}

export function formatCppCode(code: string): string {
  const lines = code.split('\n');
  const needsFormatting = lines.length === 1
    || lines.some((line) => line.length >= 180 || (line.match(/;/g)?.length ?? 0) > 2);
  if (!needsFormatting) return code;

  const source = code.replace(/\s+/g, ' ').trim();
  let formatted = '';
  let indent = 0;
  let parentheses = 0;
  let quote = '';
  let escaped = false;

  const append = (value: string) => {
    if (value === ' ') {
      if (formatted && !formatted.endsWith(' ') && !formatted.endsWith('\n')) formatted += ' ';
      return;
    }
    formatted += value;
  };
  const newline = () => {
    formatted = formatted.trimEnd();
    if (!formatted.endsWith('\n')) formatted += '\n';
    formatted += '    '.repeat(Math.max(0, indent));
  };

  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      append(char);
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = '';
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      append(char);
    } else if (char === '(') {
      parentheses++;
      append(char);
    } else if (char === ')') {
      parentheses = Math.max(0, parentheses - 1);
      append(char);
    } else if (char === '{' && parentheses === 0) {
      append(' ');
      append('{');
      indent++;
      newline();
    } else if (char === '}' && parentheses === 0) {
      if (formatted.trim() && !formatted.endsWith('\n')) newline();
      const lastNewline = formatted.lastIndexOf('\n');
      if (lastNewline >= 0 && !formatted.slice(lastNewline + 1).trim()) {
        formatted = formatted.slice(0, lastNewline + 1);
      }
      indent = Math.max(0, indent - 1);
      formatted += '    '.repeat(indent) + '}';
      const remaining = source.slice(i + 1).trimStart();
      if (remaining.startsWith('else')) {
        append(' else');
        i = source.indexOf('else', i + 1) + 3;
        if (source.slice(i).trimStart().startsWith('if')) {
          append(' if');
          i = source.indexOf('if', i) + 1;
        }
      } else if (remaining.startsWith(';')) {
        append(';');
        i = source.indexOf(';', i + 1);
        newline();
      } else {
        newline();
      }
    } else if (char === ';' && parentheses === 0) {
      append(';');
      newline();
    } else if (/\s/.test(char)) {
      append(' ');
    } else {
      append(char);
    }
  }

  return formatted.trim();
}

function describeLine(line: string): string {
  const text = line.trim();
  if (!text) return '';
  if (text.startsWith('//') || text.startsWith('/*') || text.startsWith('*')) return 'This comment explains the intent of the nearby code.';
  if (text.startsWith('#include')) return 'Imports standard C++ declarations needed by the solution.';
  if (text.startsWith('using namespace')) return 'Allows standard-library names to be written without the `std::` prefix.';
  if (/^(template|class|struct)\b/.test(text)) return 'Declares the type or generic structure used to organize this solution.';
  if (/^(public|private|protected):$/.test(text)) return 'Sets which members of the class can be accessed from outside.';
  const inlineIf = text.match(/^if\s*\((.*)\)\s*(.+)$/);
  if (inlineIf) return `If ${inlineIf[1]} is true, ${describeLine(inlineIf[2])}`;
  if (/^return\b/.test(text)) return `Returns ${text.replace(/^return\s+/, '').replace(/;$/, '')} to the caller and ends this function path.`;
  if (/^if\s*\(/.test(text)) return `Checks whether ${text.replace(/^if\s*\(/, '').replace(/\)\s*\{?$/, '')}; the body runs only when this condition is true.`;
  if (/^else if\s*\(/.test(text)) return 'Checks the next mutually exclusive condition after the preceding branch was false.';
  if (/^}\s*else if\s*\(/.test(text)) return 'Closes the previous branch, then checks the next mutually exclusive condition.';
  if (/^}\s*else\b/.test(text)) return 'Closes the previous branch and runs this block when its condition was false.';
  if (/^else\b/.test(text)) return 'Runs this branch when the preceding condition was false.';
  if (/^(for|while)\s*\(/.test(text)) return `Repeats the following block according to this loop condition: ${text.replace(/\{$/, '').trim()}.`;
  if (/^do\b/.test(text)) return 'Begins a loop whose body executes at least once before its condition is checked.';
  if (/^switch\s*\(/.test(text)) return 'Selects a branch based on the value of the expression in parentheses.';
  if (/^case\b|^default:/.test(text)) return 'Marks the branch for the matching switch value.';
  if (/^break;/.test(text)) return 'Stops the nearest loop or switch immediately.';
  if (/^continue;/.test(text)) return 'Skips the rest of this loop iteration and advances to the next one.';
  if (/^[{}]+$/.test(text) || text === '};') return text.startsWith('}') ? 'Closes the current block or scope.' : 'Opens a block for the declaration or control structure above.';
  if (/^[\w:<>,*&\s]+\s+[A-Za-z_]\w*\s*\([^;]*\)\s*\{?$/.test(text)) {
    const name = text.match(/\s([A-Za-z_]\w*)\s*\(/)?.[1] ?? 'this function';
    return `Defines ${name}, the function that performs this part of the solution; its parameters supply the input it processes.`;
  }
  if (/^(?:(?:const|static|unsigned|signed)\s+)*(?:int|long|long long|size_t|bool|char|double|float|string|auto|vector|unordered_map|unordered_set|map|set|queue|stack|deque|priority_queue)\b/.test(text)) {
    const name = text.match(/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:long\s+long|long|int|size_t|bool|char|double|float|string|auto|(?:vector|unordered_map|unordered_set|map|set|queue|stack|deque|priority_queue)<.*>)\s*[*&]*\s*([A-Za-z_]\w*)/)?.[1];
    const meaning = name
      ? /left|start|begin/i.test(name) ? 'marks the left/start boundary'
        : /right|end/i.test(name) ? 'marks the right/end boundary'
          : /read|index|idx|pos/i.test(name) ? 'tracks the current position'
            : /write/i.test(name) ? 'tracks where the next retained value should be written'
              : /sum|prefix/i.test(name) ? 'stores an accumulated sum or prefix state'
                : /count|freq/i.test(name) ? 'stores a count or frequency'
                  : /best|answer|result|maximum|minimum/i.test(name) ? 'stores the best answer found so far'
                    : /current|curr/i.test(name) ? 'stores the state for the current position'
                      : /visited/i.test(name) ? 'records which states have already been processed'
                        : /dp/i.test(name) ? 'stores a reusable dynamic-programming state'
                          : 'stores a value or data structure used by the algorithm'
      : 'declares a value or data structure used by the algorithm';
    return `Declares ${name ?? 'a value'}; ${meaning}${text.includes('=') ? ` and initializes it with ${text.split('=').slice(1).join('=').replace(/;$/, '').trim()}` : ''}.`;
  }
  if (/\.push_back\(/.test(text)) return 'Appends a value to the end of the vector.';
  if (/\.pop_back\(/.test(text)) return 'Removes the last value from the vector.';
  if (/\.push\(|\.emplace\(/.test(text)) return 'Adds a new item to the data structure.';
  if (/\.pop\(/.test(text)) return 'Removes the next item from the data structure.';
  if (/\.front\(/.test(text)) return 'Reads the item at the front without removing it.';
  if (/\.back\(/.test(text)) return 'Reads the item at the back without removing it.';
  if (/\b(sort|stable_sort)\s*\(/.test(text)) return 'Reorders the selected range into sorted order.';
  if (/\b(min|max)\s*</.test(text) || /\b(min|max)\s*\(/.test(text)) return 'Compares candidate values and keeps the smaller or larger value required by the algorithm.';
  if (/\bswap\s*\(/.test(text)) return 'Exchanges the two values so each moves to the other position.';
  if (/^\+\+|^--|^\w+\+\+|^\w+--/.test(text)) return 'Moves the tracked index or counter by one to make progress.';
  if (/^[A-Za-z_]\w*(?:\[[^\]]+\]|\.[A-Za-z_]\w*)*\s*(?:\+=|-=|\*=|\/=|%=|=)/.test(text)) {
    const target = text.match(/^([A-Za-z_]\w*(?:\[[^\]]+\]|\.[A-Za-z_]\w*)*)/)?.[1] ?? 'the target';
    const operator = text.match(/(\+=|-=|\*=|\/=|%=|=)/)?.[1];
    if (operator === '=') return `Updates ${target} with the newly calculated value on the right-hand side.`;
    return `Updates ${target} using ${operator}, combining its previous value with the right-hand side.`;
  }
  if (/^\/\//.test(text)) return 'Comment.';
  if (/^\w+\s*\(/.test(text)) {
    const name = text.match(/^([A-Za-z_]\w*)/)?.[1];
    return `Calls ${name ?? 'a helper'} to perform this step of the algorithm.`;
  }
  return 'Performs the operation shown; relate it to the current loop invariant and the values it updates.';
}

export function explainCppLines(code: string): CodeLineExplanation[] {
  return formatCppCode(code).split('\n').flatMap((line, index) => {
    const explanation = describeLine(line);
    return explanation ? [{ lineNumber: index + 1, code: line.trim(), explanation }] : [];
  });
}
