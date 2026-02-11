When designing UI animations and transitions:
- **Avoid "Snap" Transitions**: Progress bars and counters should not jump instantly to their final values. Use easing functions.
- **Tight Choreography**: Ensure related animations (like progress bars completing and numbers finishing rolling) are synchronized. 
  - If a number rolls for 1.5s, the progress bar should ideally finish around the same time or slightly earlier (e.g. 0.8s-1.0s) to create a sense of "arrival".
  - Avoid "dead air" where the user waits for more than 1s without any visual activity.
- **Victory/Completion States**: Provide a brief "breathing room" (1.0s - 1.5s) after a process completes to acknowledge success, but do not drag it out unnecessarily (avoid >2s unless there is critical information to read).
- **Loading State**: Tickers and loaders should feel active. Subtitles or status text should update frequently enough (e.g., every 1.5s) to assure the user the system is working.