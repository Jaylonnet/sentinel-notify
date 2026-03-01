# Sentinel-Notify 🛡️📢

A decoupled, event-driven Node.js system demonstrating **Rate Limiting** and **Automated Notifications**.

## 🏗️ Architecture
This project implements two core services that communicate asynchronously:
- **Rate Limiter Service**: A security layer using a **Sliding Window** algorithm to prevent API abuse. It features an in-memory Map store with a background cleanup task to prevent memory leaks.
- **Notification Service**: A layered alert engine (Service-Model-App) that processes multi-channel notifications (Email, SMS, Security Logs).

## 🚀 Key Patterns & Skills
- **Observer Pattern**: Services are decoupled via `EventEmitter`. The Limiter emits security events without knowing who is listening.
- **Dependency Injection**: Database and Emitter instances are injected via constructors for high testability.
- **Memory Management**: Background `setInterval` housekeeping purges stale user data from the heap.
- **Layered Design**: Strict separation of concerns between Data, Logic, and Transport layers.

## 🛠️ How it Works
1. When a user exceeds the defined limit (e.g., 100 requests / 10s), the `RateLimiter` blocks the request.
2. It then emits a \`security_alert\` event.
