# Donating a package to BEAM Community

BEAM Community adopts Elixir and Erlang packages that people still rely on, so they stay maintained, secure and released. This is how a package joins.

## What we need

We say yes when two things are true:

1. **Someone will maintain it.** That can be you, the original author, or another volunteer, but it has to be a named person who plans to stay involved. A small group of active maintainers looks after every package here, so a package without a maintainer is usually a no, however useful it is.
2. **The current owner will transfer it.** That means the GitHub repository *and* the Hex package. We take transfers, not forks: a transfer keeps the issues, stars and links, and people keep finding the package where they already look.

## The steps

### 1. Propose it

[Start a discussion in Ideas](https://github.com/orgs/beam-community/discussions/new?category=ideas) with:

- the package, with links to its repository and its Hex page
- who uses it and what state it is in
- what it needs: releases, fixes, Elixir or OTP updates, a new maintainer
- who will maintain it once it moves
- whether the current owner has agreed to transfer it, with a link to that conversation if it happened somewhere public

### 2. We review it

BEAM Community maintainers reply in the discussion. We check the two conditions above, and we will say so plainly if the package is not a fit.

### 3. We adopt it

Once we agree, the current owner moves the package over.

**Hex.** Transfer the package to the `beam_community` organization:

```bash
mix hex.owner transfer PACKAGE beam_community
```

`transfer` makes the organization the owner and removes the existing owners; Hex requires it when a package moves to an organization. Maintainers then publish through the organization. If you want to stay a package owner, say so in the discussion and we will add you back.

**GitHub.** In the repository's settings, use *Transfer ownership* and choose `beam-community`. GitHub only allows the transfer if you can create repositories in our organization. If it refuses, tell us in the discussion: we will either add you to the organization for the move, or you can transfer the repository to a BEAM Community admin, who moves it in.

## After the move

Maintainers of BEAM Community take it from there:

- [ ] Confirm `mix hex.owner list PACKAGE` shows `beam_community`.
- [ ] Give the new maintainers access to the repository.
- [ ] Add the repository to [common-config](https://github.com/beam-community/common-config#usage) so it gets our CI, linting, release and publishing workflows.
- [ ] Set up Hex publishing for the repository ([Hex workload identity](https://github.com/beam-community/common-config/blob/main/docs/hex-workload-identity.md)).
- [ ] Update links in the README, `mix.exs` (`source_url`, `homepage_url`) and the docs to the new location.
- [ ] Triage open issues and pull requests.
- [ ] Announce it in the discussion, and on the site when it is one of our featured packages.
