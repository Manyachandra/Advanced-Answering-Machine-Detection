# Contributing

This is an assignment project. For questions or improvements, please create an issue or pull request.

## Development Setup

1. Clone the repository
2. Run `npm install`
3. Set up environment variables (see README.md)
4. Run `npx prisma db push` to set up the database
5. Start the Python service: `cd python-service && python app.py`
6. Start the Next.js app: `npm run dev`

## Code Style

- Follow TypeScript best practices
- Use ESLint and Prettier
- Add JSDoc comments for complex functions
- Write modular, testable code

## Testing

Test each AMD strategy with:
- Voicemail numbers (should detect as machine)
- Personal numbers (should detect as human)
- Edge cases (silence, low confidence)

