# AI Continuity Documentation for Coddle

## Project Purpose
Coddle is a daily coding word game for developers that challenges players to guess a coding-related word within six attempts.

## Tech Stack Summary
- **Framework:** Nuxt 3
- **Frontend Library:** Vue 3
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Deployment:** Vercel

## Folder Structure Overview
```
/docs         # Documentation files
/src          # Source files
  ├── components   # Vue components
  ├── pages        # Application pages
  ├── store        # Vuex store
  └── assets       # Static assets
```

## Key Design Decisions
- **Daily Word Selection:** Uses UTC date offset to select a word, ensuring a unique challenge for each player every day.
- **LocalStorage State Persistence:** Player progress is saved using localStorage to allow users to resume their game seamlessly.
- **Word Evaluation Logic:** Implements logic to check player guesses against the selected word, providing feedback on correctness.
- **Share Format:** Players can share their results in a standardized format that others can use to compare.
- **Wordlist Curation:** The wordlist is curated to include relevant coding terminology while maintaining a balance between common and challenging words.
- **Color Scheme:** A visually appealing color scheme is chosen to enhance user experience and engagement.
- **Mobile-First Approach:** The application is designed with a mobile-first approach to cater to users on various devices.

## Version-Gated Roadmap Summary
- **v1.0 MVP:** Initial release with basic gameplay features.
- **v1.5:** Validation at 500+ Daily Active Users (DAU).
- **v2.0:** Monetization strategy at 2k+ DAU.
- **v3.0:** Scaling strategies for 10k+ DAU.

## Instructions for AI Assistants
This document should be referenced during conversations about project status, technical discussions, and feature planning. AI assistants can extract relevant information to provide context and continuity in discussions.

## Current Project Status
Currently, the project is in active development with ongoing feature enhancements and user feedback collection.

## Key Learnings
- Importance of user engagement in game design.
- Need for regular updates based on player feedback.

## Common Questions
- **What is Coddle?**
  Coddle is a daily coding word game designed for developers to enhance their coding vocabulary in a fun way.
- **What technologies are used?**
  Coddle utilizes Nuxt 3, Vue 3, Tailwind CSS, TypeScript, and Vercel for deployment.
- **How often is the word updated?**
  The word is updated daily based on the UTC date.
- **Can I play on mobile?**
  Yes, Coddle is designed with a mobile-first approach, ensuring an optimal experience on all devices.
