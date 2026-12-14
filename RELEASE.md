# Release checks

1. Run the contract, isolated package and browser suites on the exact main revision. Include keyboard, pointer rollback, touch and reduced motion.
2. Verify the Pages version marker matches the source revision. Test the main gallery and each standalone route.
3. Confirm no unresolved issues or pull requests. Check exact-commit CodeQL, dependency alerts, secrets and malware.
4. Dispatch the GitHub Release workflow with the verified revision, confirm the tag and compare the source/individual/umbrella archives with the checksum manifest.
5. Dispatch the scoped GitHub Packages workflow using that existing release tag. Verify each package by installing its exact version from GitHub Packages.
6. Public npm is owner-managed and independent. Do not overwrite or reuse a release tag, or infer proof for an unverified CDN or registry.
