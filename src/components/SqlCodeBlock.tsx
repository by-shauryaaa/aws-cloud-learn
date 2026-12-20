import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';

const SQL_KEYWORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
  'CREATE', 'TABLE', 'ALTER', 'DROP', 'TRUNCATE', 'RENAME', 'VIEW', 'AS', 'ON',
  'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'CROSS', 'NATURAL', 'SELF',
  'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC', 'DISTINCT', 'UNION', 'ALL',
  'INTERSECT', 'MINUS', 'EXCEPT', 'IN', 'NOT', 'NULL', 'AND', 'OR', 'BETWEEN',
  'LIKE', 'EXISTS', 'ANY', 'PRIMARY', 'FOREIGN', 'KEY', 'REFERENCES', 'UNIQUE',
  'CHECK', 'DEFAULT', 'GRANT', 'REVOKE', 'COMMIT', 'ROLLBACK', 'SAVEPOINT',
  // PL/SQL
  'DECLARE', 'BEGIN', 'END', 'EXCEPTION', 'REPLACE', 'TRIGGER', 'BEFORE', 'AFTER',
  'INSTEAD', 'OF', 'FOR', 'EACH', 'ROW', 'IF', 'THEN', 'ELSIF', 'ELSE', 'LOOP',
  'WHILE', 'EXIT', 'WHEN', 'PROCEDURE', 'FUNCTION', 'RETURN', 'CURSOR', 'OPEN',
  'FETCH', 'CLOSE', 'IS', 'OUT', 'MOD',
]);

const SQL_TYPES = new Set([
  'INT', 'INTEGER', 'VARCHAR', 'VARCHAR2', 'CHAR', 'TEXT', 'NUMBER', 'DECIMAL',
  'NUMERIC', 'FLOAT', 'DOUBLE', 'DATE', 'TIME', 'DATETIME', 'TIMESTAMP',
  'BOOLEAN', 'BLOB', 'CLOB', 'RECORD', 'TYPE', 'ROWTYPE', 'SYSDATE',
]);

const SQL_FUNCTIONS = new Set([
  'COUNT', 'SUM', 'AVG', 'MAX', 'MIN', 'DBMS_OUTPUT', 'PUT_LINE',
]);

interface Token {
  type: 'comment' | 'string' | 'bind' | 'number' | 'keyword' | 'type' | 'func' | 'plain';
  text: string;
}

function tokenizeSql(code: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /(--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|\b:?(?:OLD|NEW)\.[A-Za-z_][A-Za-z0-9_]*|%[A-Za-z]+|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', text: code.slice(lastIndex, match.index) });
    }
    const word = match[0];
    if (word.startsWith('--') || word.startsWith('/*')) {
      tokens.push({ type: 'comment', text: word });
    } else if (word.startsWith("'")) {
      tokens.push({ type: 'string', text: word });
    } else if (word.startsWith(':OLD.') || word.startsWith(':NEW.') || word.startsWith('OLD.') || word.startsWith('NEW.')) {
      tokens.push({ type: 'bind', text: word });
    } else if (word.startsWith('%')) {
      tokens.push({ type: 'type', text: word });
    } else if (/^\d/.test(word)) {
      tokens.push({ type: 'number', text: word });
    } else {
      const upper = word.toUpperCase();
      if (SQL_KEYWORDS.has(upper)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (SQL_TYPES.has(upper)) {
        tokens.push({ type: 'type', text: word });
      } else if (SQL_FUNCTIONS.has(upper)) {
        tokens.push({ type: 'func', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < code.length) {
    tokens.push({ type: 'plain', text: code.slice(lastIndex) });
  }
  return tokens;
}

const TOKEN_COLORS: Record<Token['type'], string> = {
  comment: '#7F8C9B',
  string: '#98C379',
  bind: '#F59E0B',
  number: '#D19A66',
  keyword: '#FFAD4D',
  type: '#61AFEF',
  func: '#56B6C2',
  plain: '#E5E7EB',
};

interface SqlCodeBlockProps {
  code: string;
  label?: string;
}

export function SqlCodeBlock({ code, label = 'SQL / PL/SQL' }: SqlCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const cleanCode = code.replace(/\n$/, '');
  const tokens = useMemo(() => tokenizeSql(cleanCode), [cleanCode]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(cleanCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }).catch(() => {});
  };

  return (
    <div
      className="my-4 rounded-xl border overflow-hidden not-prose"
      style={{ borderColor: '#2E3039', backgroundColor: 'var(--bg-code)' }}
    >
      <div
        className="flex items-center justify-between px-3.5 py-1.5 border-b"
        style={{ backgroundColor: '#131317', borderColor: '#2A2C34' }}
      >
        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-400">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded border border-zinc-700 text-zinc-300 hover:border-[var(--accent)] hover:text-white cursor-pointer transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-[12.5px] font-mono leading-relaxed m-0">
        <code>
          {tokens.map((t, idx) => (
            <span
              key={idx}
              style={{
                color: TOKEN_COLORS[t.type],
                fontWeight: t.type === 'keyword' ? 600 : undefined,
                fontStyle: t.type === 'comment' ? 'italic' : undefined,
              }}
            >
              {t.text}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
