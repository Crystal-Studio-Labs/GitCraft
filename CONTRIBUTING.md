# Contributing to GitCraft

Thank you for helping make **GitCraft** the best open-source GitHub profile studio!

## How to Add a New Theme
1. Open `src/lib/themes.ts`.
2. Add your new theme definition object to the `THEMES` array:

```typescript
{
  id: 'my-custom-theme',
  name: 'My Custom Theme',
  bgColor: '#...',
  cardBg: '#...',
  borderColor: '#...',
  primaryText: '#...',
  accentCyan: '#...',
  accentPurple: '#...'
}
```
3. Submit a Pull Request with a screenshot!

---

## Development Workflow
```bash
npm install
npm run dev
npm run build
```
