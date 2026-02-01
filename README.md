# PulseBoard

PulseBoard is a small React Native + Expo app that shows a live notification feed.  
You’ll see some random notifications for messages, calls, and status updates, with smooth animations and light haptic feedback.

Design Inspiration:  
Notification List by Olivia Angper (Dribbble): https://dribbble.com/shots/24521203-Notification-List?utm_source=Clipboard_Shot&utm_campaign=oliviaangper&utm_content=Notification%20List&utm_medium=Social_Share&utm_source=Clipboard_Shot&utm_campaign=oliviaangper&utm_content=Notification%20List&utm_medium=Social_Share

---

## What’s Inside

- Live notifications every 3 seconds
- Smooth enter and layout animations
- Haptic feedback (iOS only)
- Clean separation of logic and UI
- Works on Android and iOS

---

## Project Structure

app/index.tsx        -> App entry  
containers/          -> Connects logic to UI  
components/          -> UI parts (list, card)  
hooks/               -> Timers, app state, logic  
types/               -> Data types  
constants/           -> Theme & colors  

---

## Key Decisions

- Animations run on native UI thread
- Uses setTimeout chain for true random timing
- List capped to 100 items to save memory
- Timer stops when app goes to background
- New items appear on top without scroll jump

---

## Bugs Fixes

- Removed list flicker during animations
- Fixed duplicate key issue on hot reload
- Prevented haptics from firing in background (iOS)

---

## Trade-offs

- No message persistence, Feed resets when app restarts
- Slightly higher memory usage for smoother animations

---

## Tech Stack

- React Native  
- Expo SDK 54  
- TypeScript  
- Expo Router  
- React Native Reanimated  
- Expo Haptics  
