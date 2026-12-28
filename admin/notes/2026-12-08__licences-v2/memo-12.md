# Memo 12: a container per user, keys per user: the architecture for a secure server-side sgit

Dinis Cruz to the newsroom writer, 10 December 2026 (voice, lightly edited). A follow-on to memo 11 (the GitHub remote code execution talk), and the first of the architecture articles.

- A memory from when Kubernetes came out of Google: stories that Google ran containers in the billions, and (as Dinis remembers it) that the reason was a container per user to access their resources. "I remember thinking, that is a great design." (To check: what Google actually said.)
- Apply it to a server-side sgit: a secure version of GitHub, even with the data exposed, using sgit as the platform and giving the keys only to a certain process. The user logs in (SSH); their key is used to derive the keys the server side can use. Storage challenges stay the same as GitHub's, but not the security problems: even if a process were tricked into reading storage outside a user's account, it could not read it, because it has no keys.
- The pattern: when the user logs in, allocate a container to that user; it holds only the keys that user needs at that moment, no more (like the IAM work: only the exact keys needed). An evolution of the secure harness on the server side and of deployments already written about.
- Authentication and authorisation done by encryption, not by code: much safer.
- Efficiency and scale: a central process's efficiencies are diluted because it has to run across many servers anyway, so it is already distributed and complex, change is hard to manage, and the code keeps growing. With a container per user you can run different versions of the code at once, smaller versions, and users do not run code they do not need. Before LLMs and our flow this was impossible or very hard to build; now it is possible. "This is, for me, the next design pattern that I will implement."
- Detection: clear paths, clear accesses, vaults accessed per user; in a graph, any outside access stands out.
- Also: sign requests, put cryptographic hashes on network requests. This is for mission-critical infrastructure and apps that must be designed to be extremely secure.
