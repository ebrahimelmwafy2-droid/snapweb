# Snapchat Rebuild - AI & Multi-Language Edition
#### Video Demo: [https://youtu.be/kVMzJV_pNx0]
#### Description:

## Project Overview
This is my Final Project for CS50x 2026. I have built a comprehensive "Snapchat Rebuild" using the Next.js and TailwindCSS frameworks. This isn't just a UI clone; it's a functional application integrated with Web Development and supports three major languages: Arabic, English, and Chinese.

## Key Features
* **Camera & UI:** A custom camera interface and a smooth horizontal navigation system that mimics the real Snapchat experience.

## Technical Details (Design Choices)
I chose **Next.js and TailwindCSS** for this project because of its superior ability to handle multi-platform development and its robust "Internationalization" (i18n) packages. Dealing with Chinese characters and Arabic RTL layouts simultaneously was a significant challenge that I overcame by using custom font families and conditional UI rendering.

For the **AI component**, I used [ذكر اسم الـ API اللي استخدمته مثل Gemini] to power the chat feature. This required handling asynchronous data and managing API keys securely.

## File Structure
* `lib/avatar.ts`: Handles the theme and language initialization.
* `camera/Camera.tsx`: Manages the camera hardware and UI overlay.
* `chat/page.tsx`: The interface for the AI chat and messaging.
* `chat/page.tsx`: The logic for communicating with the AI API.
* `lib/l10n/`: Contains the localization files for the three languages.

## About the Developer
I am a young developer who completed CS50x. This project represents the culmination of my learning journey, from understanding Html, Css, Javascripts to building complex mobile applications with modern frameworks.