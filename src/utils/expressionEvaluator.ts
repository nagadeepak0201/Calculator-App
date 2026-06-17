type Token =
  | { type: 'number'; value: number }
  | { type: 'identifier'; name: string }
  | { type: 'operator'; value: string }
  | { type: 'lparen' }
  | { type: 'rparen' };

const FUNCTIONS = new Set([
  'sin',
  'cos',
  'tan',
  'asin',
  'acos',
  'atan',
  'log',
  'ln',
  'sqrt',
  'abs',
]);

const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
};

function tokenize(expression: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;

  while (index < expression.length) {
    const char = expression[index];

    if (/\s/.test(char)) {
      index += 1;
      continue;
    }

    if (/\d/.test(char) || (char === '.' && /\d/.test(expression[index + 1] ?? ''))) {
      let end = index + 1;
      while (end < expression.length && /[\d.]/.test(expression[end])) {
        end += 1;
      }

      const value = Number(expression.slice(index, end));
      if (Number.isNaN(value)) {
        throw new Error('Invalid number');
      }

      tokens.push({ type: 'number', value });
      index = end;
      continue;
    }

    if (/[a-z]/i.test(char)) {
      let end = index + 1;
      while (end < expression.length && /[a-z]/i.test(expression[end])) {
        end += 1;
      }

      tokens.push({
        type: 'identifier',
        name: expression.slice(index, end).toLowerCase(),
      });
      index = end;
      continue;
    }

    if ('+-*/^'.includes(char)) {
      tokens.push({ type: 'operator', value: char });
      index += 1;
      continue;
    }

    if (char === '(') {
      tokens.push({ type: 'lparen' });
      index += 1;
      continue;
    }

    if (char === ')') {
      tokens.push({ type: 'rparen' });
      index += 1;
      continue;
    }

    throw new Error('Invalid character');
  }

  return tokens;
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function applyFunction(name: string, value: number): number {
  switch (name) {
    case 'sin':
      return Math.sin(toRadians(value));
    case 'cos':
      return Math.cos(toRadians(value));
    case 'tan':
      return Math.tan(toRadians(value));
    case 'asin':
      return (Math.asin(value) * 180) / Math.PI;
    case 'acos':
      return (Math.acos(value) * 180) / Math.PI;
    case 'atan':
      return (Math.atan(value) * 180) / Math.PI;
    case 'log':
      return Math.log10(value);
    case 'ln':
      return Math.log(value);
    case 'sqrt':
      return Math.sqrt(value);
    case 'abs':
      return Math.abs(value);
    default:
      throw new Error('Unknown function');
  }
}

class Parser {
  private tokens: Token[];
  private position = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  parse(): number {
    const value = this.parseExpression();
    if (this.peek()) {
      throw new Error('Unexpected token');
    }
    return value;
  }

  private peek(): Token | undefined {
    return this.tokens[this.position];
  }

  private consume(): Token {
    const token = this.tokens[this.position];
    if (!token) {
      throw new Error('Unexpected end of expression');
    }
    this.position += 1;
    return token;
  }

  private isOperator(token: Token | undefined, operators: string): token is Extract<Token, { type: 'operator' }> {
    return token?.type === 'operator' && operators.includes(token.value);
  }

  private consumeOperator(): Extract<Token, { type: 'operator' }> {
    const token = this.consume();
    if (token.type !== 'operator') {
      throw new Error('Expected operator');
    }
    return token;
  }

  private parseExpression(): number {
    let value = this.parseTerm();

    while (this.isOperator(this.peek(), '+-')) {
      const operator = this.consumeOperator().value;
      const right = this.parseTerm();
      value = operator === '+' ? value + right : value - right;
    }

    return value;
  }

  private parseTerm(): number {
    let value = this.parsePower();

    while (this.isOperator(this.peek(), '*/')) {
      const operator = this.consumeOperator().value;
      const right = this.parsePower();
      if (operator === '/') {
        if (right === 0) {
          throw new Error('Division by zero');
        }
        value /= right;
      } else {
        value *= right;
      }
    }

    return value;
  }

  private parsePower(): number {
    let value = this.parseUnary();

    if (this.isOperator(this.peek(), '^')) {
      this.consumeOperator();
      const right = this.parseUnary();
      value = value ** right;
    }

    return value;
  }

  private parseUnary(): number {
    if (this.isOperator(this.peek(), '+-')) {
      const operator = this.consumeOperator().value;
      const value = this.parseUnary();
      return operator === '-' ? -value : value;
    }

    return this.parseFactor();
  }

  private parseFactor(): number {
    const token = this.peek();

    if (!token) {
      throw new Error('Unexpected end of expression');
    }

    if (token.type === 'number') {
      this.consume();
      return token.value;
    }

    if (token.type === 'identifier') {
      const { name } = this.consume() as Extract<Token, { type: 'identifier' }>;

      if (FUNCTIONS.has(name)) {
        if (this.peek()?.type !== 'lparen') {
          throw new Error('Expected opening parenthesis');
        }
        this.consume();
        const value = this.parseExpression();
        if (this.peek()?.type !== 'rparen') {
          throw new Error('Expected closing parenthesis');
        }
        this.consume();
        return applyFunction(name, value);
      }

      if (name in CONSTANTS) {
        return CONSTANTS[name];
      }

      throw new Error('Unknown identifier');
    }

    if (token.type === 'lparen') {
      this.consume();
      const value = this.parseExpression();
      if (this.peek()?.type !== 'rparen') {
        throw new Error('Expected closing parenthesis');
      }
      this.consume();
      return value;
    }

    throw new Error('Invalid expression');
  }
}

export function evaluateExpression(expression: string): number {
  const trimmed = expression.trim();
  if (!trimmed) {
    throw new Error('Empty expression');
  }

  const tokens = tokenize(trimmed);
  return new Parser(tokens).parse();
}
