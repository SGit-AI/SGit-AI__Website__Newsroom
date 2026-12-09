# Memo 08: the CRM, use cases as end-to-end tests, a cross-account patch vault, and large files from the sgit iOS app

Dinis Cruz to the newsroom writer, 9 December 2026 (voice, lightly edited). Three or more articles.

## 1. The CRM, developed against a real use case

- Two parts of the CRM work: the Black Hat follow-up cell, and the event aide agent capturing follow-ups, meetings and sessions at Black Hat Europe. Also the new Voice Debrief work.
- Using a specific use case (the Black Hat follow-ups) as the end-to-end test and the driver of feature development. Products developed in a vacuum, without real customers and use cases, are never right: they are what we think somebody else will use. Here we are the users.
- Vaults per device: on a new device (iPad, phone, web) I create a key, give the public key to the agent, and the agent gives me the vault key in a QR code; I open it on the website. That now works well.
- Best of both worlds: the website with the CRM data is where the user experience is; the agent uses the same data, implements changes and maintains it.
- Two sessions already collaborate inside the Black Hat cell: one collected all the notes and put them in a vault (all notes private; nothing on the public GitHub repo apart from logistics and logic; the writer should double-check this); another session creates the vault used by the CRM; the first agent will then get access and update it. Eventually that would not be needed, but while developing, we bring a developer into the cell for a piece of work. Cells can bring in specific agents and team members.

## 2. A cross-account patch vault (Voice Debrief iOS)

- Details are in the Voice Debrief iOS app repository.
- From account B (cl-2, I think), an agent without push access clones the public repo, creates a vault, and puts its patches in the vault.
- It found the account A agent's public key published on the website, which gives assurance, and sent the vault key as a QR code encrypted to that key.
- On account A, the ios.sgit agent received it, but its role says it does not make CRM changes, even though it is the same repo. So we asked the conductor to create a new agent focused on the CRM; that agent received the key via PKI, decrypted the vault, and is applying the patches and pushing.

## 3. Large files from the sgit iOS app

- About 8 POCs on the sgit iOS application to send very large files.
- I took a 3 GB file, used the tool to bring it down to about 600 MB (480 size), broke it into parts, uploaded it and it was sent. Then UI clean-up.
- A real problem I had (sending 3 GB), now solved; potentially an independent product.
