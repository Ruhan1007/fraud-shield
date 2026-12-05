# FraudShield India

A responsive React + Vite prototype for the PromptWars Bengaluru “Fraud Shield: Fighting AI-Powered Scams” challenge.

## Features
- Message / call-transcript checker with explainable, client-side warning-signal rules.
- Clear next-step guidance without claiming to authenticate a caller or prove a message is fraudulent.
- Emergency actions: call 1930, visit the National Cyber Crime Reporting Portal, and call 112 for immediate physical danger.
- Victim-first response checklist, scam-pattern explainers and interactive scenario practice.
- Responsive layout, keyboard-friendly native controls, reduced-motion support.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this folder to a public GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

No environment variables are required for the current demo.

## Important implementation note
The message checker is a transparent keyword/rule-based prototype that runs in the browser. It is not an AI model, a forensic deepfake detector, a URL reputation service, or a guarantee that a message is safe. A production version should connect a secure backend to vetted threat-intelligence sources and a multimodal model, add rate limiting and abuse controls, and clearly disclose what data is sent to any provider. Never ask users to submit OTPs, PINs, CVVs or passwords.

## Official help links
- Financial cyber fraud helpline: **1930**
- National Cyber Crime Reporting Portal: https://cybercrime.gov.in
- Emergency response: **112**
